# tests/test_email_analyzer.py
from app.models import EmailAnalysisRequest
from app.detection.email_analyzer import analyze_email_details

def test_risky_email_analysis():
    # Setup standard scholarship scam payload
    req = EmailAnalysisRequest(
        sender="rewards@scholarship-awards-dept-verification.example.com",
        subject="URGENT: Complete Your Scholarship Registration Immediately!",
        body=(
            "Dear Student,\n\n"
            "Congratulations! You have been selected as a winner of the $10,000 Global Excellence "
            "Academic Scholarship. To claim your funds, you must complete your registration form immediately.\n\n"
            "Please click the link below to verify your details, including your SSN and bank account, "
            "so we can transfer your funds before the end of the day. Failure to verify within 12 hours "
            "will result in automatic disqualification.\n\n"
            "Link: http://verify.excellence-scholarships-portal.example.com/claim-awards\n\n"
            "Regards,\nScholarship Rewards Desk"
        ),
        links=["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
        attachments=[]
    )
    result = analyze_email_details(req)
    assert result.risk_score >= 70
    assert result.risk_level in ["High", "Critical"]
    assert any("Urgent Language" in flag for flag in result.red_flags) or any("Specific Short Deadline" in flag for flag in result.red_flags)
    assert len(result.red_flags) > 2

def test_safe_email_analysis():
    # Setup safe library notification payload
    req = EmailAnalysisRequest(
        sender="library-services@university.example.edu",
        subject="Book Return Reminder: 'Introduction to Algorithms'",
        body=(
            "Dear Alex,\n\n"
            "This is an automated reminder that your borrowed book, 'Introduction to Algorithms (3rd Edition),' "
            "is due back at the main campus library on July 2nd.\n\n"
            "If you wish to renew this book, you can log into your student account portal or visit "
            "the circulation desk in person. You do not need to do anything if you plan to return it on "
            "or before the due date.\n\n"
            "Library Catalog Portal: https://library.university.example.edu/my-account\n\n"
            "Best regards,\nUniversity Library Services"
        ),
        links=["https://library.university.example.edu/my-account"],
        attachments=[]
    )
    result = analyze_email_details(req)
    assert result.risk_score < 25
    assert result.risk_level == "Low"
    assert len(result.red_flags) == 0
    assert any("Educational Safe Domain" in sig for sig in result.trust_signals)

