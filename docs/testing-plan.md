# Testing Plan - MIRAGE Heuristic Verification

This plan defines the validation strategy to ensure the correctness, stability, and safety of the MIRAGE risk scanning systems and mock simulation engine.

---

## 1. Test Objectives
* Verify that the Email Analyzer correctly parses and scores diverse templates.
* Verify that the URL Trust Analyzer accurately flags malicious subdomains, homographs, and IP-based links.
* Confirm that the Simulation Lab logs user decisions and registers scores correctly.
* Ensure the Admin Dashboard displays consistent calculated metrics.
* Prove that no network-active or credential-stealing code path is implemented.

---

## 2. Test Cases Specification

### Suite A: Email Risk Analyzer Tests
* **TC-EMA-001 (High Risk Email - Scholarship Scam)**:
  * *Input*: An email offering a fake scholarship asking for immediate SSN/bank registration.
  * *Expected Output*: Score >= 70, Category: `High Risk`. Rules triggered: Urgency keywords, sensitive data request.
* **TC-EMA-002 (High Risk Email - Password Expiry)**:
  * *Input*: Mock system admin warning of immediate password expiry with a mismatched sender domain.
  * *Expected Output*: Score >= 70, Category: `High Risk`. Rules triggered: Urgent action required, domain alignment mismatch.
* **TC-EMA-003 (Safe Email - Normal Newsletter)**:
  * *Input*: Standard education/internship newsletter without urgency and clean domains.
  * *Expected Output*: Score <= 30, Category: `Safe`. Rules triggered: None or minor triggers.

### Suite B: URL Trust Analyzer Tests
* **TC-URL-001 (Homograph Attack)**:
  * *Input*: `http://paypаl.example.com` (using Cyrillic 'а').
  * *Expected Output*: Score >= 70. Triggered rule: Homograph / non-ASCII character spoofing.
* **TC-URL-002 (Excessive Subdomains)**:
  * *Input*: `http://login.verification.secure.paypal.com-verify.example.com/login`
  * *Expected Output*: Score >= 60. Triggered rule: High subdomain depth, deceptive paypal subdomain keywords.
* **TC-URL-003 (Safe Link)**:
  * *Input*: `https://docs.example.com/resource`
  * *Expected Output*: Score <= 15. Triggered rule: None (Safe domain).

### Suite C: Controlled Simulation Lab Tests
* **TC-SIM-001 (Correct Phishing Report)**:
  * *Input*: User identifies a mock phishing scenario and clicks "Report".
  * *Expected Output*: Success, feedback showing matched red flags, score logged as a correct pass.
* **TC-SIM-002 (Failed Scam Identification)**:
  * *Input*: User trusts a phishing simulation and clicks "Trust/Verify".
  * *Expected Output*: Warning feedback, explanation drawer displays, score logged as an incorrect action (compromise).

### Suite D: Admin Dashboard Analytics Tests
* **TC-DASH-001 (Aggregation Integrity)**:
  * *Input*: Multiple mock simulation runs (3 passes, 2 failures).
  * *Expected Output*: Dashboard API return values match exactly: 60% Pass Rate, 40% Fail Rate.

---

## 3. Acceptance Criteria
* **Risk Categorization Accuracy**: 100% of defined dummy-data files must categorize exactly as pre-defined (phishing templates = High/Suspicious, normal templates = Safe).
* **Zero Network Requests**: The system must run entirely locally, showing no external API dependencies for detection.
* **Responsive Layout**: UI elements must render gracefully without visual overlaps or broken scaling.
