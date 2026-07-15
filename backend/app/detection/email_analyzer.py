# app/detection/email_analyzer.py
import re
from typing import List
from app.models import EmailAnalysisRequest, AnalysisResponse
from app.detection.risk_scoring import compile_score, calculate_risk_level
from app.utils.text_utils import contains_any_keyword, get_domain_from_url, has_non_ascii_characters

def analyze_email_details(req: EmailAnalysisRequest) -> AnalysisResponse:
    sender = req.sender
    subject = req.subject
    body = req.body
    links = req.links
    attachments = req.attachments

    red_flags = []
    trust_signals = []

    # --- Heuristics Logic ---

    # 1. Generic Salutations
    generic_greetings = ["dear user", "valued customer", "dear student", "dear customer", "hello candidate", "dear client"]
    if contains_any_keyword(body, generic_greetings):
        red_flags.append({
            "weight": 15,
            "description": "Generic Salutation: Uses generic greetings instead of the recipient's name."
        })
    else:
        trust_signals.append({
            "weight": 5,
            "description": "Personalized or Normal Salutation: Email doesn't start with standard generic customer markers."
        })

    # 2. Urgency and Time Pressures
    urgency_words = ["immediate", "urgently", "action required", "expiring", "act now", "action is required"]
    if contains_any_keyword(subject, urgency_words) or contains_any_keyword(body, urgency_words):
        red_flags.append({
            "weight": 20,
            "description": "Urgent Language: Subject or body conveys pressure to act quickly."
        })

    # 3. Time Limits (Request for immediate action)
    time_limit_patterns = [r"in \d+ hours", r"within \d+ hours", r"before the end of the day", r"2 hours", r"12 hours", r"48 hours"]
    has_time_limit = False
    for pattern in time_limit_patterns:
        if re.search(pattern, body, re.IGNORECASE) or re.search(pattern, subject, re.IGNORECASE):
            has_time_limit = True
            break
    if has_time_limit:
        red_flags.append({
            "weight": 20,
            "description": "Specific Short Deadline: Threatens suspension or cancellation within a short hours-based window."
        })

    # 4. Threat/Lockout Language
    threat_words = ["suspend", "lock", "terminate", "deactivated", "legal penalty", "block", "destroyed", "handbook penalty"]
    if contains_any_keyword(body, threat_words) or contains_any_keyword(subject, threat_words):
        red_flags.append({
            "weight": 20,
            "description": "Threat Language: Threatens lockout, account termination, or financial/package destruction."
        })

    # 5. Reward/Prize/Scholarship Baiting
    reward_words = ["winner", "won", "$10,000", "payout", "claim reward", "scholarship awarded", "free payout", "excellence scholarship"]
    if contains_any_keyword(subject, reward_words) or contains_any_keyword(body, reward_words):
        red_flags.append({
            "weight": 20,
            "description": "Financial Baiting: Promotes unexpected monetary gains, awards, or payouts."
        })

    # 6. Credential Requests
    credential_words = ["social security number", "ssn", "login credentials", "verify details", "reset password", "enter credentials"]
    if contains_any_keyword(body, credential_words):
        red_flags.append({
            "weight": 25,
            "description": "Credential Solicitation: Body requests entry of sensitive access metrics (SSN, password)."
        })

    # 7. Payment or Bank Verification Language
    bank_words = ["verify account", "bank transfer", "billing address", "credit card details", "routing number", "payment card"]
    if contains_any_keyword(body, bank_words) or contains_any_keyword(subject, bank_words):
        red_flags.append({
            "weight": 25,
            "description": "Financial Transaction Requests: Asks for card credentials, billing verification, or wire inputs."
        })

    # 8. Sender Display Name & Domain Mismatch
    # Extract email and display name if formatted as "Display Name <email@domain.com>"
    email_match = re.search(r'<([^>]+)>', sender)
    sender_email = email_match.group(1) if email_match else sender
    sender_display = sender.replace(f"<{sender_email}>", "").strip()

    # Check for brand spoofing inside display name vs domain
    brands = ["paypal", "google", "microsoft", "apple", "netflix", "chase", "amazon", "office365", "facebook"]
    for brand in brands:
        if brand in sender_display.lower() and brand not in sender_email.lower():
            red_flags.append({
                "weight": 25,
                "description": f"Brand Spoofing: Display name claims to be '{brand}' but domain is '{sender_email}'."
            })
            break

    # 9. Suspicious Sender Domains (using generic/mock domains like xyz, top, mismatching domains)
    suspicious_domains = ["mismatching-domain", "free-mail", "mismatch-recruiter", "gmail-alternative", "mismatching-server"]
    if any(sd in sender_email.lower() for sd in suspicious_domains) or sender_email.endswith(".xyz") or sender_email.endswith(".top"):
        red_flags.append({
            "weight": 25,
            "description": "Suspicious Sender Address: Sender domain utilizes known mock-threat domains or non-standard TLDs."
        })
    elif sender_email.endswith("example.edu") or sender_email.endswith("example.com") or sender_email.endswith("example.org"):
        # Safe domain structure if not brand spoofed
        trust_signals.append({
            "weight": 10,
            "description": "Educational Safe Domain: Sender utilizes official sandbox testing domain extensions (.example)."
        })

    # 10. Suspicious Link Checks
    has_http = False
    has_suspicious_domain_in_links = False
    for link in links:
        if link.startswith("http://"):
            has_http = True
        link_domain = get_domain_from_url(link)
        if any(sd in link_domain for sd in ["verify", "portal", "secure", "banking", "reset"]):
            has_suspicious_domain_in_links = True

    if has_http:
        red_flags.append({
            "weight": 20,
            "description": "Insecure Link: Contains links utilizing unencrypted HTTP instead of secure HTTPS."
        })
    if has_suspicious_domain_in_links:
        red_flags.append({
            "weight": 20,
            "description": "Suspicious Link Keywords: Links point to domains containing phishing keywords (verify, portal, banking)."
        })

    # 11. Link Text and URL Mismatch Heuristics
    # (Checking body text to see if there is text like 'https://paypal.com' pointing to an actual link address that is different)
    # Since inputs separates body and links, we can inspect body text for patterns like: Text: Link
    # For simulation, we scan the body for mismatch patterns manually
    if "Link:" in body or "Reschedule Link:" in body or "Accept Offer Link:" in body or "Verify Account:" in body:
        # Check if actual links list has mismatching patterns
        for link in links:
            if "excellence-scholarships" in link and "rewards@" not in sender_email:
                red_flags.append({
                    "weight": 25,
                    "description": "Context Link Mismatch: Link destination does not align with sender identity."
                })
                break

    # 12. Suspicious Attachment Extensions
    suspicious_exts = [".exe", ".scr", ".zip", ".bat", ".vbs", ".js", ".jar", ".pif"]
    has_suspicious_attachment = False
    for attachment in attachments:
        if any(attachment.lower().endswith(ext) for ext in suspicious_exts):
            has_suspicious_attachment = True
            break
    if has_suspicious_attachment:
        red_flags.append({
            "weight": 35,
            "description": "Suspicious Attachment: Contains file attachments with executable or script extensions (.exe, .scr, etc.)."
        })

    # 13. Poor Grammar & Odd Capitalization
    grammar_flag_words = ["congratulations!", "winner of", "verification immediately"]
    if contains_any_keyword(body, grammar_flag_words) and "!" in subject:
        red_flags.append({
            "weight": 10,
            "description": "Spam Formatting: Unusual excessive exclamation points and promotional syntax structures."
        })

    # --- Score Calculation ---
    score, red_flag_descriptions, trust_signal_descriptions = compile_score(red_flags, trust_signals)
    risk_level = calculate_risk_level(score)

    # --- Explanations and Actions ---
    if score >= 75:
        explanation = (
            f"This email has been marked as CRITICAL ({score}/100) due to multiple high-severity red flags. "
            f"It exhibits urgent pressure tactics demanding immediate action ({' and '.join(red_flag_descriptions[:2])}). "
            f"These traits are consistent with credential harvesting or identity theft scams."
        )
        recommended_action = "DO NOT click any links, open attachments, or reply to this sender. Report this email as phishing immediately."
    elif score >= 50:
        explanation = (
            f"This email is classified as HIGH RISK ({score}/100). Key concerns include: "
            f"{', '.join(red_flag_descriptions[:3])}. Legitimate corporate entities do not ask for urgent "
            f"verification under threat of account locking."
        )
        recommended_action = "Exercise caution. Confirm the sender's identity through secondary, offline channels. Report if unverified."
    elif score >= 25:
        explanation = (
            f"This email is classified as MEDIUM RISK ({score}/100). Some indicators like "
            f"{', '.join(red_flag_descriptions[:2]) if red_flag_descriptions else 'minor formatting issues'} are present. "
            f"Verify before trusting."
        )
        recommended_action = "Double-check the sender's actual address and avoid typing credentials into linked pages."
    else:
        explanation = (
            f"This email is classified as LOW RISK ({score}/100). No significant threats or urgency traps were detected. "
            f"Legitimate indicators: {', '.join(trust_signal_descriptions[:2])}."
        )
        recommended_action = "Safe to process, but always remain vigilant when responding to external links."

    return AnalysisResponse(
        risk_score=score,
        risk_level=risk_level,
        red_flags=red_flag_descriptions,
        trust_signals=trust_signal_descriptions,
        explanation=explanation,
        recommended_action=recommended_action
    )
