# app/data/dummy_emails.py

DUMMY_EMAILS = {
    "phishing": [
        {
            "id": "email_phish_001",
            "sender": "rewards@scholarship-awards-dept-verification.example.com",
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
        {
            "id": "email_phish_002",
            "sender": "it-support@mismatching-domain.example.com",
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
        {
            "id": "email_phish_003",
            "sender": "tracking-update@global-delivery-logistics.example.com",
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
        {
            "id": "email_phish_004",
            "sender": "hr-talent-acquisition@mismatch-recruiter.example.com",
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
        {
            "id": "email_phish_005",
            "sender": "security-alerts@secure-trust-bank-online.example.com",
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
        }
    ],
    "safe": [
        {
            "id": "email_safe_001",
            "sender": "library-services@university.example.edu",
            "subject": "Book Return Reminder: 'Introduction to Algorithms'",
            "body": (
                "Dear Student,\n\n"
                "This is a automated reminder that your borrowed book, 'Introduction to Algorithms (3rd Edition),' "
                "is due back at the main campus library on July 2nd.\n\n"
                "If you wish to renew this book, you can log into your student account portal or visit "
                "the circulation desk in person. No immediate action is required if you plan to return it on "
                "or before the due date.\n\n"
                "Library Catalog Portal: https://library.university.example.edu/my-account\n\n"
                "Best regards,\nUniversity Library Services"
            ),
            "links": ["https://library.university.example.edu/my-account"],
            "attachments": []
        },
        {
            "id": "email_safe_002",
            "sender": "team-leads@office-workspace.example.com",
            "subject": "Weekly Project Status Review Meeting",
            "body": (
                "Hi Team,\n\n"
                "Please note that our weekly project sync has been rescheduled to Friday at 10:00 AM. "
                "We will review the milestone dashboard and discuss plans for the next sprint.\n\n"
                "The meeting agenda is available in our shared documentation workspace.\n\n"
                "Meeting link: https://docs.office-workspace.example.com/sync-agenda\n\n"
                "Thanks,\nManagement Team"
            ),
            "links": ["https://docs.office-workspace.example.com/sync-agenda"],
            "attachments": []
        },
        {
            "id": "email_safe_003",
            "sender": "registrar-office@university.example.edu",
            "subject": "Confirmation of Fall 2026 Semester Registration",
            "body": (
                "Hello Student,\n\n"
                "This email confirms that you have successfully registered for the following courses for the Fall 2026 term:\n"
                "* CS-301: Systems Programming\n"
                "* CS-302: Database Management Systems\n"
                "* CS-310: Web Application Design\n\n"
                "You can download your schedule and payment invoice from the student registration portal.\n\n"
                "Student Portal: https://portal.university.example.edu/registration\n\n"
                "Registrar Office"
            ),
            "links": ["https://portal.university.example.edu/registration"],
            "attachments": []
        },
        {
            "id": "email_safe_004",
            "sender": "tech-insights@developer-community.example.org",
            "subject": "Developer Community: Monthly Newsletter - June Edition",
            "body": (
                "Welcome Developers,\n\n"
                "In this month's digest, we look at the growing adoption of FastAPI in enterprise setups, "
                "standard React performance patterns, and recent additions to open-source UI libraries.\n\n"
                "To manage your email preferences or unsubscribe from this list, visit your settings page.\n\n"
                "Manage Preferences: https://community.developer-community.example.org/newsletter/unsubscribe\n\n"
                "Happy coding,\nDeveloper Community Editors"
            ),
            "links": ["https://community.developer-community.example.org/newsletter/unsubscribe"],
            "attachments": []
        },
        {
            "id": "email_safe_005",
            "sender": "human-resources@corporate-office.example.com",
            "subject": "Updated Remote Work Guidelines for Q3",
            "body": (
                "Dear Employees,\n\n"
                "We are publishing the updated Remote Work Guidelines for the third quarter. These adjustments "
                "aim to support flexible working arrangements while maintaining core team collaboration hours.\n\n"
                "Please review the full policy document in the company handbook directory at your convenience.\n\n"
                "Company Directory: https://handbook.corporate-office.example.com/policies/remote-work\n\n"
                "Regards,\nHR Operations Department"
            ),
            "links": ["https://handbook.corporate-office.example.com/policies/remote-work"],
            "attachments": []
        }
    ]
}
