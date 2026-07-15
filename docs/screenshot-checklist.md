# Screenshot Checklist for Final Evaluation Report

To prepare the internship submission, capture screenshots of the following features and terminal states:

---

## 1. Authentication Screens
* [ ] **Secure Login Page**: Showing main login fields, side panel student credentials, status chips, and helper note.
* [ ] **Failed Login State**: Showing the red validation error banner for wrong credentials.
* [ ] **Successful Logged-in Overview**: Dashboard home page displaying the active student profile in the navbar, student credentials card, and pipeline steps.

---

## 2. Risk Analyzer Modules
* [ ] **Email Analyzer Empty State**: Showing text input fields for sender, subject, body, links, and attachments.
* [ ] **Email Analyzer Result State (Phishing)**: Displaying a simulated phishing email with a High/Critical risk rating and highlighted red flags.
* [ ] **Email Analyzer Result State (Safe)**: Displaying a mock newsletter with a Low risk rating and trust signals.
* [ ] **URL Analyzer Empty State**: Showing the link entry search input.
* [ ] **URL Analyzer Result State**: Displaying Punycode conversion for homograph attacks and deconstructed domain segments.

---

## 3. Simulation & Metrics
* [ ] **Simulation Scenario State**: Displaying a mock email inbox scenario with 5 custom action selections.
* [ ] **Simulation Debrief State**: Displaying grading score (100 or 0), correct response confirmation, and guided cybersecurity takeaways.
* [ ] **Awareness Dashboard**: Renders totals and displays the custom SVG neon bar charts showing red flag counts.
* [ ] **Methodology/About Page**: Renders the complete 8 structured sections.

---

## 4. Technical / CLI Checks
* [ ] **Backend Tests Passed**: Terminal window showing pytest execution results with all 22 tests passing.
* [ ] **Frontend Build Passed**: Terminal window showing `npm run build` production bundling compilation with zero errors.
* [ ] **Swagger API Docs**: Browser showing `/docs` containing the interactive OpenAPI testing interface.
* [ ] **Auth Login API Test**: Testing `/auth/login` endpoint through the Swagger UI with success.
