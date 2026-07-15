# MIRAGE Sanitized Dataset Registry

This folder contains the project-specific, sanitized, and safe datasets compiled for **MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*). These datasets support local testing, diagnostics, simulation scenarios, and demonstration modules.

## Ethical Data Guidelines
*   **Zero Live Phishing Feeds**: No URLs or email content link to active phishing servers or live malicious hosts.
*   **Reserved Domains Only**: All hyperlinks use official reserved or dummy domains (such as `.example`, `.test`, `example.com`, `example.org`, `university.example`), completely preventing users from visiting live malicious sites.
*   **No Real Credentials**: No passwords, access keys, or personal credentials are included.
*   **Sanitized Datasets**: All email bodies, subjects, and parameters are structured for training and validation purposes in local, sandboxed environments.

## File Registry

### 1. [email_samples.csv](file:///d:/Internship%20Project/mirage-cyber-awareness-system/datasets/email_samples.csv)
*   **Contents**: 30 email records (15 phishing-like, 15 safe) across academic, administrative, and corporate templates.
*   **Columns**:
    *   `id`: Unique identifier.
    *   `label`: `phishing_like` or `safe`.
    *   `category`: `scholarship`, `password_expiry`, `delivery_issue`, `internship_offer`, `bank_verification`, `academic_notice`, `library_notice`, `event_update`, `fee_reminder`, `general_safe`.
    *   `sender`: Mock sender email address.
    *   `subject`: Email subject text.
    *   `body`: Email body text content.
    *   `links`: JSON array of links parsed from the email.
    *   `attachments`: JSON array of mock filenames.
    *   `expected_risk_level`: Low, Medium, High, or Critical.
    *   `expected_red_flags`: JSON array of threat indicators.
    *   `notes`: Contextual developer logs.

### 2. [url_samples.csv](file:///d:/Internship%20Project/mirage-cyber-awareness-system/datasets/url_samples.csv)
*   **Contents**: 30 URL records (15 risky-like, 15 safe) containing common visual spoofing structures.
*   **Columns**:
    *   `id`: Unique identifier.
    *   `label`: `risky_like` or `safe`.
    *   `url`: Full link URL path.
    *   `category`: `login_verification`, `password_reset`, `delivery_tracking`, `scholarship_claim`, `payment_confirmation`, `academic_resource`, `documentation`, `safe_portal`.
    *   `expected_risk_level`: Low, Medium, High, or Critical.
    *   `expected_red_flags`: JSON array of spoofing markers.
    *   `notes`: Audit notes.

### 3. [simulation_scenarios.csv](file:///d:/Internship%20Project/mirage-cyber-awareness-system/datasets/simulation_scenarios.csv)
*   **Contents**: 8 controlled educational phishing simulation scenarios mapped to user interfaces.
*   **Columns**:
    *   `scenario_id`: Unique scenario key.
    *   `title`: User-facing title.
    *   `category`: Topic category.
    *   `mock_sender`: Impersonated sender.
    *   `subject`: Simulated subject line.
    *   `body`: Simulated body text.
    *   `link_shown`: Suspicious URL path displayed.
    *   `action_options`: JSON array of user response choices (e.g., Report, Trust).
    *   `correct_action`: The correct awareness choice.
    *   `red_flags`: JSON array of warning indicators.
    *   `learning_tip`: Target educational advice.
    *   `difficulty_level`: Easy, Medium, or Hard.
