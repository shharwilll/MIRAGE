# app/data/dummy_scenarios.py

DUMMY_SCENARIOS = [
    {
        "scenario_id": "sim_scholarship",
        "title": "Academic Reward Alert",
        "mock_email_content": {
            "sender": "rewards@scholarship-awards-dept-verification.example.com",
            "reply_to": "studentawards999@free-mail-host.example",
            "subject": "URGENT: Complete Your Scholarship Registration Immediately!",
            "body": (
                "Dear Student,\n\n"
                "Congratulations! You have been selected as a winner of the $10,000 Global Excellence "
                "Academic Scholarship. To claim your funds, you must complete your registration form immediately.\n\n"
                "Please click the link below to verify your details, including your SSN and bank account, "
                "so we can transfer your funds before the end of the day. Failure to verify within 12 hours "
                "will result in automatic disqualification.\n\n"
                "Link: http://verify.excellence-scholarships-portal.example.com/claim-awards\n\n"
                "Regards,\nScholarship Rewards Desk"
            ),
            "links": ["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
            "attachments": []
        },
        "visible_red_flags": [
            "Sender domain 'scholarship-awards-dept-verification.example.com' is extremely long and suspicious.",
            "Reply-to field does not align with sender address (uses a free-mail provider).",
            "High urgency language ('URGENT', 'Immediately', 'Failure within 12 hours').",
            "Requests highly sensitive credentials (SSN and bank account).",
            "Uses HTTP instead of HTTPS for a sensitive financial portal link."
        ],
        "possible_actions": ["Report as Phishing", "Trust/Verify", "Archive/Delete"],
        "correct_action": "Report as Phishing",
        "explanation": (
            "This email exhibits classic indicators of a phishing attempt: high-pressure urgency cues, "
            "a mismatch between the sender domain and reply-to address, and requests for critical sensitive "
            "credentials (SSN and banking details) over insecure HTTP links."
        ),
        "learning_tip": "Always verify unexpected scholarship or financial offers through your university's official student portal or registrar office directly."
    },
    {
        "scenario_id": "sim_password_expiry",
        "title": "System Administrator Alert",
        "mock_email_content": {
            "sender": "it-support@mismatching-domain.example.com",
            "reply_to": "admin@mail-server-host.example",
            "subject": "SECURITY ALERT: Your password expires in 2 hours!",
            "body": (
                "Dear User,\n\n"
                "Your corporate system password is set to expire in exactly 2 hours. To maintain access "
                "to your emails, files, and payroll account, you are required to perform password "
                "verification immediately.\n\n"
                "If you do not update your password, your account will be suspended and you must "
                "contact corporate HR in person to reactivate it.\n\n"
                "Click here to keep your current password: "
                "http://login.corporate-security-update.example.com/reset\n\n"
                "Thank you,\nIT Infrastructure Services"
            ),
            "links": ["http://login.corporate-security-update.example.com/reset"],
            "attachments": []
        },
        "visible_red_flags": [
            "Sender display name 'it-support' is coupled with a generic, unrelated domain 'mismatching-domain.example.com'.",
            "Extreme urgency threshold (2-hour limit).",
            "Threatens server suspension to force quick action.",
            "Visual identity of link doesn't match official company domains."
        ],
        "possible_actions": ["Report as Phishing", "Trust/Verify", "Archive/Delete"],
        "correct_action": "Report as Phishing",
        "explanation": (
            "System administrators will rarely issue short-duration password demands (e.g. 2 hours) with "
            "threats of immediate account lockout. Furthermore, the domain name in the sender email does "
            "not match the organization's official domain."
        ),
        "learning_tip": "If a password update is needed, navigate to the official organizational portal manually. Do not follow password-reset links inside emails."
    },
    {
        "scenario_id": "sim_delivery_issue",
        "title": "Postal Logistics Update",
        "mock_email_content": {
            "sender": "tracking-update@global-delivery-logistics.example.com",
            "reply_to": "delivery-returns-office@gmail-alternative.example",
            "subject": "Shipping Update: Package pending delivery due to incorrect address",
            "body": (
                "Dear Customer,\n\n"
                "We tried to deliver your parcel containing important documents, but the address "
                "provided was incomplete. Your package has been returned to our regional sorting hub.\n\n"
                "To reschedule delivery, please pay the address modification fee of $1.50 immediately "
                "by visiting our portal. If the package is not claimed within 48 hours, it will be destroyed.\n\n"
                "Reschedule Link: http://delivery-update.parcel-tracking-portal.example.com/pay-fees\n\n"
                "Thank you for choosing our delivery service,\nLogistic Support"
            ),
            "links": ["http://delivery-update.parcel-tracking-portal.example.com/pay-fees"],
            "attachments": []
        },
        "visible_red_flags": [
            "Vague salutation 'Dear Customer' instead of the recipient's name.",
            "Reply-to field redirects to a free-mail provider alternative rather than the official domain.",
            "Financial solicitation ($1.50 fee) to correct an address mistake.",
            "Coercion language warning that the package will be destroyed."
        ],
        "possible_actions": ["Report as Phishing", "Trust/Verify", "Archive/Delete"],
        "correct_action": "Report as Phishing",
        "explanation": (
            "Phishers frequently leverage package delivery issues because many users are regularly expecting "
            "parcels. By asking for a tiny payment ($1.50), they attempt to steal payment card credentials."
        ),
        "learning_tip": "If you receive a delivery warning, open a new browser tab and check the tracking number directly on the official shipping website."
    },
    {
        "scenario_id": "sim_internship_offer",
        "title": "Recruitment Selection Notification",
        "mock_email_content": {
            "sender": "hr-talent-acquisition@mismatch-recruiter.example.com",
            "reply_to": "hiring-coordinator112@free-mail.example",
            "subject": "Urgent: Selection for Remote Summer Internship Program",
            "body": (
                "Hello Candidate,\n\n"
                "We reviewed your application on our jobs board and are pleased to offer you the position "
                "of Remote Research Assistant with an immediate starting salary of $4,500/month.\n\n"
                "Because we have limited seats available, you must confirm your acceptance by filling "
                "out the onboarding form and submitting your payment card details for background "
                "verification immediately.\n\n"
                "Accept Offer Link: http://onboard.recruiting-hub-portal.example.com/apply\n\n"
                "Warm regards,\nHR Team"
            ),
            "links": ["http://onboard.recruiting-hub-portal.example.com/apply"],
            "attachments": []
        },
        "visible_red_flags": [
            "Unsolicited job offer with a high salary ($4,500/month) for unknown applications.",
            "Demand for immediate background checks via credit card submissions.",
            "Mismatching sender and reply-to free-mail fields.",
            "Generic salutation 'Hello Candidate' instead of the user's name."
        ],
        "possible_actions": ["Report as Phishing", "Trust/Verify", "Archive/Delete"],
        "correct_action": "Report as Phishing",
        "explanation": (
            "Job scams often bait students during internship season. Legitimate employers will never ask "
            "for credit or debit card details during recruitment or background onboarding."
        ),
        "learning_tip": "Never share financial detail profiles during recruitment. Verify jobs by reaching out directly to the company via their official career portal."
    },
    {
        "scenario_id": "sim_bank_verification",
        "title": "Financial Account Warning",
        "mock_email_content": {
            "sender": "security-alerts@secure-trust-bank-online.example.com",
            "reply_to": "customer-care-desk@mismatching-server.example",
            "subject": "Suspicious activity detected on your credit card account!",
            "body": (
                "Dear Valued Customer,\n\n"
                "Our fraud department detected suspicious transactions on your debit/credit card today. "
                "As a security precaution, your online banking access has been locked.\n\n"
                "To unlock your access and verify your account, please log in immediately using our secure "
                "verification server.\n\n"
                "Verify Account: http://online.banking.secure-trust-verify.example.com/auth\n\n"
                "Secure Trust Bank Fraud Protection Team"
            ),
            "links": ["http://online.banking.secure-trust-verify.example.com/auth"],
            "attachments": []
        },
        "visible_red_flags": [
            "Severe alert claiming the user's banking account is locked.",
            "Sender display name mimics a bank but utilizes an unregistered mockup domain.",
            "Call to action requests immediate authentication log inputs.",
            "Use of HTTP rather than secure HTTPS for financial portal links."
        ],
        "possible_actions": ["Report as Phishing", "Trust/Verify", "Archive/Delete"],
        "correct_action": "Report as Phishing",
        "explanation": (
            "Banks almost never send emails containing direct hyperlinks to login interfaces. They instruct "
            "users to visit the official website or application independently to resolve security locks."
        ),
        "learning_tip": "Treat financial account warnings with extreme caution. Always call the customer support phone number on the back of your credit/debit card to verify."
    }
]
