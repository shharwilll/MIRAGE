# app/detection/url_analyzer.py
import re
from app.models import URLAnalysisRequest, AnalysisResponse
from app.detection.risk_scoring import compile_score, calculate_risk_level
from app.utils.text_utils import get_domain_from_url, check_homograph_spoof, extract_brand_keywords

def analyze_url_details(req: URLAnalysisRequest) -> AnalysisResponse:
    url = req.url.strip()
    red_flags = []
    trust_signals = []

    domain = get_domain_from_url(url)
    url_lower = url.lower()
    domain_lower = domain.lower()

    # --- Heuristics Logic ---

    # 1. HTTP vs HTTPS Check
    if url_lower.startswith("http://"):
        red_flags.append({
            "weight": 20,
            "description": "Insecure Protocol: URL uses unencrypted HTTP instead of secure HTTPS."
        })
    elif url_lower.startswith("https://"):
        trust_signals.append({
            "weight": 10,
            "description": "Secure Protocol: URL uses encrypted HTTPS."
        })

    # 2. Length Check
    if len(url) > 75:
        red_flags.append({
            "weight": 15,
            "description": "Excessive Length: URL is unusually long (> 75 characters), typical of obfuscation."
        })

    # 3. IP Address Host Check
    # Regex matching IPv4 addresses
    ipv4_pattern = r'^(\d{1,3}\.){3}\d{1,3}$'
    if re.match(ipv4_pattern, domain):
        red_flags.append({
            "weight": 35,
            "description": "IP Host Address: The URL uses a raw IP address instead of a registered domain name."
        })

    # 4. Too Many Hyphens Check
    # Checks hyphens in domain and overall URL
    hyphen_count = domain.count("-")
    if hyphen_count > 2:
        red_flags.append({
            "weight": 15,
            "description": f"Excessive Hyphens: Domain contains {hyphen_count} hyphens, which is common in spoofed brand structures."
        })

    # 5. Homograph / Unicode Spoofing Check
    if check_homograph_spoof(domain):
        red_flags.append({
            "weight": 40,
            "description": "IDN Homograph Spoof: Domain uses non-ASCII or punycode characters resembling Latin scripts."
        })

    # 6. Leet-speak Number Substitutions Check
    leet_substitutions = [r"paypа1", r"g00gle", r"m1crosoft", r"appl3", r"netfl1x", r"chаs3"]
    has_leet = False
    for pattern in leet_substitutions:
        if re.search(pattern, url_lower):
            has_leet = True
            break
    if has_leet:
        red_flags.append({
            "weight": 30,
            "description": "Character Substitution: Detected leet-speak character substitutions (e.g. 0 for o, 1 for i/l)."
        })

    # 7. Suspicious TLD patterns
    suspicious_tlds = [".xyz", ".top", ".info", ".work", ".click", ".gq", ".cf", ".ml", ".ga"]
    if any(domain_lower.endswith(tld) for tld in suspicious_tlds):
        red_flags.append({
            "weight": 25,
            "description": "Suspicious TLD: The domain ends with a high-risk registry Top-Level Domain (e.g., .xyz, .top)."
        })

    # 8. Deceptive Keywords Check (login, verify, account, password, payment)
    deceptive_keywords = ["login", "verify", "verification", "account", "password", "payment", "reset", "billing"]
    found_keywords = [kw for kw in deceptive_keywords if kw in url_lower]
    if found_keywords:
        # Check if they are inside the path or subdomains
        red_flags.append({
            "weight": 20,
            "description": f"Sensitive Keywords: URL contains deceptive login/banking keywords: {', '.join(found_keywords)}."
        })

    # 9. Brand Impersonation / Subdomain Mimicking
    # (Checking if brand names appear inside subdomains or path, but the base domain is different)
    brands = ["paypal", "google", "microsoft", "apple", "netflix", "chase", "amazon", "office365", "facebook"]
    for brand in brands:
        # Brand is in the URL, but the actual domain does not end with brand.com/brand.org etc.
        # e.g., paypal.com-verify.example.com
        if brand in domain_lower and not domain_lower.endswith(f"{brand}.com") and not domain_lower.endswith(f"{brand}.org") and not domain_lower.endswith(f"{brand}.net"):
            red_flags.append({
                "weight": 30,
                "description": f"Brand Subdomain Impersonation: Brand '{brand}' is used as a subdomain/prefix on a different root domain."
            })
            break

    # 10. Too Many Subdomains
    # Counting dot separators in hostname. Legitimate domains usually have 1 or 2 dots. >3 dots is suspicious.
    dots_count = domain.count(".")
    if dots_count > 3:
        red_flags.append({
            "weight": 15,
            "description": f"Deep Subdomain Nesting: Domain contains {dots_count} subdomain segments, common in spoof URLs."
        })

    # 11. URL Shorteners
    shorteners = ["bit.ly", "tinyurl.com", "t.co", "ow.ly", "is.gd", "buff.ly", "adf.ly"]
    if any(shortener in domain_lower for shortener in shorteners):
        red_flags.append({
            "weight": 20,
            "description": "URL Shortener: Uses a shortening service which obfuscates the final redirection destination."
        })

    # 12. Mismatched Brand Claims in Domain path
    # e.g. hostname is secure-trust-verify.example.com, and path contains brand like netflix
    # We check if brands in path don't match hostname brand
    brands_found = extract_brand_keywords(url)
    if brands_found:
        # If the brand is in path but not hostname
        for brand in brands_found:
            if brand not in domain_lower:
                red_flags.append({
                    "weight": 30,
                    "description": f"Domain/Path Brand Mismatch: Brand '{brand}' is mentioned in the URL, but the host domain is '{domain}'."
                })
                break

    # 13. Safe Sandbox Domain Trust Signal
    safe_sandbox_domains = ["example.com", "example.org", "example.net", "university.example.edu", "office-workspace.example.com"]
    # Check if root domain matches any safe sandboxes, and does not have brand spoofing flags
    is_safe_sandbox = any(domain_lower.endswith(sd) for sd in safe_sandbox_domains)
    has_brand_impersonation = any("Brand" in flag["description"] or "Mismatch" in flag["description"] for flag in red_flags)
    if is_safe_sandbox and not has_brand_impersonation:
        trust_signals.append({
            "weight": 15,
            "description": "Safe Sandbox Domain: The link points to an officially reserved academic testing/mock domain."
        })

    # --- Score Calculation ---
    score, red_flag_descriptions, trust_signal_descriptions = compile_score(red_flags, trust_signals)
    risk_level = calculate_risk_level(score)

    # --- Explanations and Actions ---
    if score >= 75:
        explanation = (
            f"This URL is classified as CRITICAL ({score}/100). We detected severe red flags: "
            f"{', '.join(red_flag_descriptions[:2])}. It is highly likely to be a fraudulent credential collection "
            f"form or malware redirection endpoint."
        )
        recommended_action = "DO NOT visit this link or input any information. Close the tab immediately."
    elif score >= 50:
        explanation = (
            f"This URL is classified as HIGH RISK ({score}/100). Multiple warning signs were flagged: "
            f"{', '.join(red_flag_descriptions[:3])}. Spoofed subdomains and suspicious TLD extensions "
            f"are common vectors for phishing campaigns."
        )
        recommended_action = "Avoid accessing this URL. If required, verify the domain integrity with network administrators."
    elif score >= 25:
        explanation = (
            f"This URL is classified as MEDIUM RISK ({score}/100). The presence of "
            f"{', '.join(red_flag_descriptions[:2]) if red_flag_descriptions else 'minor heuristic matches'} suggests potential safety issues."
        )
        recommended_action = "Check spelling and certificate security details carefully before browsing."
    else:
        explanation = (
            f"This URL is classified as LOW RISK ({score}/100). Legitimate indicators: "
            f"{', '.join(trust_signal_descriptions[:2])}. No malicious visual or structural signatures were found."
        )
        recommended_action = "Safe to visit under normal operating parameters."

    return AnalysisResponse(
        risk_score=score,
        risk_level=risk_level,
        red_flags=red_flag_descriptions,
        trust_signals=trust_signal_descriptions,
        explanation=explanation,
        recommended_action=recommended_action
    )
