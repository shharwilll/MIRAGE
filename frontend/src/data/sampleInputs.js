// src/data/sampleInputs.js

export const SAMPLE_EMAILS = [
  {
    label: "Phishing: Fake Scholarship Alert",
    sender: "rewards@scholarship-awards-dept-verification.example.com",
    subject: "URGENT: Complete Your Scholarship Registration Immediately!",
    body: (
      "Dear Student,\n\n" +
      "Congratulations! You have been selected as a winner of the $10,000 Global Excellence " +
      "Academic Scholarship. To claim your funds, you must complete your registration form immediately.\n\n" +
      "Please click the link below to verify your details, including your SSN and bank account, " +
      "so we can transfer your funds before the end of the day. Failure to verify within 12 hours " +
      "will result in automatic disqualification.\n\n" +
      "Link: http://verify.excellence-scholarships-portal.example.com/claim-awards\n\n" +
      "Regards,\nScholarship Rewards Desk"
    ),
    links: ["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
    attachments: []
  },
  {
    label: "Phishing: Fake Password Expiry Notice",
    sender: "it-support@mismatching-domain.example.com",
    subject: "SECURITY ALERT: Your password expires in 2 hours!",
    body: (
      "Dear User,\n\n" +
      "Your corporate system password is set to expire in exactly 2 hours. To maintain access " +
      "to your emails, files, and payroll account, you are required to perform password " +
      "verification immediately.\n\n" +
      "If you do not update your password, your account will be suspended and you must " +
      "contact corporate HR in person to reactivate it.\n\n" +
      "Click here to keep your current password: " +
      "http://login.corporate-security-update.example.com/reset\n\n" +
      "Thank you,\nIT Infrastructure Services"
    ),
    links: ["http://login.corporate-security-update.example.com/reset"],
    attachments: []
  },
  {
    label: "Safe: Course Registration Confirmation",
    sender: "registrar-office@university.example.edu",
    subject: "Confirmation of Fall 2026 Semester Registration",
    body: (
      "Dear Student,\n\n" +
      "This email confirms that you have successfully registered for the following courses for the Fall 2026 term:\n" +
      "* CS-301: Systems Programming\n" +
      "* CS-302: Database Management Systems\n" +
      "* CS-310: Web Application Design\n\n" +
      "You can download your schedule and payment invoice from the student registration portal.\n\n" +
      "Student Portal: https://portal.university.example.edu/registration\n\n" +
      "Registrar Office"
    ),
    links: ["https://portal.university.example.edu/registration"],
    attachments: []
  },
  {
    label: "Safe: Library Book Return Reminder",
    sender: "library-services@university.example.edu",
    subject: "Book Return Reminder: 'Introduction to Algorithms'",
    body: (
      "Dear Alex,\n\n" +
      "This is an automated reminder that your borrowed book, 'Introduction to Algorithms (3rd Edition),' " +
      "is due back at the main campus library on July 2nd.\n\n" +
      "If you wish to renew this book, you can log into your student account portal or visit " +
      "the circulation desk in person. You do not need to do anything if you plan to return it on " +
      "or before the due date.\n\n" +
      "Library Catalog Portal: https://library.university.example.edu/my-account\n\n" +
      "Best regards,\nUniversity Library Services"
    ),
    links: ["https://library.university.example.edu/my-account"],
    attachments: []
  }
];

export const SAMPLE_URLS = [
  {
    label: "Risky: PayPal Homograph Attack",
    url: "http://paypаl.example.com/login"
  },
  {
    label: "Risky: Deep Subdomain Layering",
    url: "http://login.verification.secure.bank.com-verify.example.com/auth"
  },
  {
    label: "Safe: Secure University Portal",
    url: "https://portal.university.example.edu/grades"
  },
  {
    label: "Safe: standard example domain",
    url: "https://example.com/"
  }
];
