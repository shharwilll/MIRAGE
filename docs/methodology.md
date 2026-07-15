# Methodology - MIRAGE Development Plan

The development of **MIRAGE** is divided into structured methodology phases:

```
[Phase 1: Heuristic Research] ──> [Phase 2: Scoring Engine Design] ──> [Phase 3: Simulation Design]
                                                                                │
[Phase 6: Verification & Docs] <── [Phase 5: Frontend/Backend Build] <── [Phase 4: UI/UX Design]
```

---

## Phase 1: Research on Phishing Patterns
* Analyze common social engineering hooks (urgency, authority, scarcity, social proof).
* Catalog structural red flags in email components (mismatched display names, look-alike domain extensions, suspicious redirect patterns).

## Phase 2: Red Flag Identification & Heuristics Mapping
Create a registry of heuristics:
* **Subject/Body Analysis**: Looking for trigger words ("Immediate", "Action Required", "Verification", "SSN").
* **Sender/Header Analysis**: Verifying alignment between the `From` header and `Reply-To` addresses.
* **URL Structure Analysis**: Parsing domains to catch homograph tactics (similar looking unicode characters), IP-based URLs, and typo-squatting.

## Phase 3: Rule-Based Risk Scoring Design
* Develop a lightweight, explainable rules parser.
* Instead of black-box machine learning, implement a deterministic, rule-based points system:
  * Minor trigger: +10 risk points (e.g., generic salutation).
  * Moderate trigger: +25 risk points (e.g., urgency keyword).
  * Critical trigger: +40 risk points (e.g., mismatched domain/reply-to, suspicious URL subdomains).
* The final risk category is calculated:
  * `Safe` (Score 0-30)
  * `Suspicious` (Score 31-69)
  * `Critical/High Risk` (Score 70-100)

## Phase 4: Dummy Dataset Creation
* Curate fictional email drafts representing common templates (Scholarship, Bank Alert, Password Expiration, Delivery Alert, Internship Offer).
* Curate risky and safe URLs to validate the parser.
* Compile these samples under `test-data/` to serve as the evaluation suite.

## Phase 5: UI/UX Design System
* Establish a premium layout with dark-mode defaults.
* **Colors**: High-contrast, tailored palette (e.g., Emerald for safe, Amber for suspicious, Rose for high risk).
* **Components**: Clean, modular cards with micro-animations on interactive hover.

## Phase 6: Backend API & Scoring Engine Implementation
* Setup a Python FastAPI service.
* Create endpoints to process JSON payloads containing email bodies/headers or URLs.
* Build the business logic using regular expressions and domain analysis modules.

## Phase 7: Simulation Inbox Workflow
* Design a mock webmail client inside the frontend.
* Populate the inbox with mock emails from our dataset.
* Implement a choice system: the user must decide to "Report", "Archive", or "Trust" each email.
* Provide an immediate "Guided Feedback" drawer explaining the exact red flags present in that scenario.

## Phase 8: Testing, Verification, and Documentation
* Perform automated test suites for the parser logic.
* Log all architectural and prompt choices.
* Write final project report drafts.
