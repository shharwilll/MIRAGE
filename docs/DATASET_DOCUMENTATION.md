# MIRAGE Dataset Layer Documentation

This document explains the design, purpose, structure, and ethical considerations of the project-specific educational dataset layer implemented in the MIRAGE system.

---

## 1. Dataset Purpose & Motivation

In cybersecurity education and awareness platforms, training data must look authentic to teach effective identification skills. However, using live phishing feeds or active malicious URLs presents serious safety risks:
*   Users might accidentally click live links.
*   Security scanners could trigger automatic blocking of the educational system.
*   Real personal credentials could be compromised.

### The Sanitized Data Approach
To eliminate these issues, MIRAGE introduces a **100% sanitized and mocked dataset layer** stored in CSV files under the `datasets/` root folder. 
*   **Safety Isolation**: All threats are mocked.
*   **Reserved Domains**: Links point only to official reserved or mock domains (e.g., `.example`, `.test`, `example.com`, `example.org`), rendering them completely harmless even if copied or clicked.
*   **Academic Credibility**: Provides structured, balanced data for local automated test suites and dashboard registry verification.

---

## 2. Dataset Structure & Schema Definitions

The dataset layer is composed of three CSV files:

### A. Email Samples (`datasets/email_samples.csv`)
Contains **30 records** (15 phishing-like, 15 safe) representing common administrative, financial, and student notification templates.

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | String | Unique identifier (e.g., `email_phish_001`). |
| `label` | String | Classification: `phishing_like` or `safe`. |
| `category` | String | Theme category (e.g., `scholarship`, `password_expiry`). |
| `sender` | String | Impersonated/mock sender address. |
| `subject` | String | Subject line. |
| `body` | String | Body text content (using `\n` characters). |
| `links` | JSON List | List of hyperlinks extracted from the message. |
| `attachments` | JSON List | List of attached filenames. |
| `expected_risk_level` | String | Expected risk evaluation (`Low`, `Medium`, `High`, `Critical`). |
| `expected_red_flags` | JSON List | List of indicators of compromise the user should identify. |
| `notes` | String | Contextual developer notes. |

### B. URL Samples (`datasets/url_samples.csv`)
Contains **30 records** (15 risky-like, 15 safe) showing common link spoofing structures (homographs, direct IP hosts, layered subdomains).

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | String | Unique identifier (e.g., `url_risky_001`). |
| `label` | String | Classification: `risky_like` or `safe`. |
| `url` | String | Fully qualified URL path. |
| `category` | String | Theme category (e.g., `login_verification`, `password_reset`). |
| `expected_risk_level` | String | Expected risk level (`Low`, `Medium`, `High`, `Critical`). |
| `expected_red_flags` | JSON List | Expected heuristic markers. |
| `notes` | String | Context notes. |

### C. Simulation Scenarios (`datasets/simulation_scenarios.csv`)
Contains **8 scenarios** that map directly to the interactive Controlled Simulation Lab.

| Column | Type | Description |
| :--- | :--- | :--- |
| `scenario_id` | String | Unique scenario key (e.g., `sim_scholarship`). |
| `title` | String | Simulated scenario title. |
| `category` | String | Subject category. |
| `mock_sender` | String | Simulated sender email. |
| `subject` | String | Email subject line. |
| `body` | String | Email text body. |
| `link_shown` | String | Hyperlink displayed to the user in the mock client. |
| `action_options` | JSON List | Available buttons (e.g., Report as Phishing, Trust/Verify). |
| `correct_action` | String | Correct choice to earn points. |
| `red_flags` | JSON List | Warnings hidden in the prompt. |
| `learning_tip` | String | Core educational takeaway. |
| `difficulty_level` | String | Difficulty: `Easy`, `Medium`, `Hard`. |

---

## 3. Category Classifications

### Email Sample Categories
1.  **`scholarship`**: Fake award alerts requesting banking credentials to claim funds.
2.  **`password_expiry`**: IT/webmail warning demanding urgent credentials updates.
3.  **`delivery_issue`**: Postal alerts asking for address modification fees.
4.  **`internship_offer`**: Fake jobs offering high salaries but requesting onboarding fees.
5.  **`bank_verification`**: Mimicked credit/debit card lock alerts.
6.  **`academic_notice`**: Fake probation warnings forcing file downloads.
7.  **`library_notice`**: Fake textbook penalty fees.
8.  **`event_update`**: Mandatory seminar registration portals.
9.  **`fee_reminder`**: Urgent bursar wire transfer reminders.
10. **`general_safe`**: Everyday campus operations, class projects, and schedule updates.

### URL Sample Categories
*   `login_verification`: Link verification pages.
*   `password_reset`: Password update portals.
*   `delivery_tracking`: Shipping logistics tracking.
*   `scholarship_claim`: Award verification portals.
*   `payment_confirmation`: Billing and wire confirmations.
*   `academic_resource`: Course documents and repositories.
*   `documentation`: Safe APIs and FAQs.
*   `safe_portal`: Secure, official university web portals.

---

## 4. Ethical Boundaries & Sandbox Limitations

*   **Closed Loop**: All files remain local. Outbound network requests are completely blocked.
*   **Fictional Credentials**: Any credentials or names are dummy-based (`sharwil@mirage.local`, `sharwil@university.example`).
*   **Static Scoring Baseline**: The heuristic scoring rules run on predefined regex matches. No telemetry or user input leaves the localhost sandbox.

---

## 5. Future Scope: Machine Learning (ML) Integration

This CSV structure was chosen to support future Machine Learning expansion of the MIRAGE platform:
1.  **Feature Extraction**: The columns (`sender`, `subject`, `body`, `links`, `attachments`) can be converted into numerical features:
    *   **TF-IDF vectorizer** to parse text patterns in `body` and `subject`.
    *   **Homograph character binary markers** in the `url` domain string.
    *   **Attachment extension encoders** mapping `.exe` or `.zip` to numerical flags.
2.  **Model Training**: The balanced labels (`phishing_like` / `safe`) provide a clean dataset to train binary classifiers (such as Logistic Regression, Support Vector Machines, or Naive Bayes) using libraries like `scikit-learn` in a local environment.
3.  **Local Inference**: The rule-based analyzer in `risk_scoring.py` could easily be augmented with a trained ML model weight file to compare regex results against statistical predictions, offering users a comprehensive hybrid risk rating.
