# MIRAGE: Project Blueprint

## 1. Final Project Description
**MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*) is a controlled phishing simulation and digital trust risk analysis system. Designed as a defensive, awareness-focused web application, MIRAGE allows users to interact with mock threat scenarios, analyze text and links using rule-based algorithms, and study threat signatures in a secure, sandboxed environment.

## 2. Problem Context & Problem Statement
Organizations lose millions to phishing, yet traditional security awareness training relies on dry slide decks or anxiety-inducing active campaigns. Users lack a sandbox where they can inspect suspicious emails and URLs without danger. MIRAGE solves this by giving users a safe analytical interface to explore, experiment, and learn the heuristics of digital trust risk.

## 3. Objectives
* Build a sandbox to analyze mock email risk and visual link spoofing.
* Design a rule-based engine that highlights warning signs (red flags).
* Develop safe, simulated interactive cyber training exercises.
* Aggregate mock statistical performance to represent organizational risk posture.
* Maintain complete documentation and evaluation logs for internship review.

## 4. Target Users
* **Employees/Students**: To learn threat identification heuristics.
* **Security Officers / Administrators**: To monitor aggregated training performance and track systemic risks.
* **Academic/Internship Evaluators**: Looking for a well-structured, original, and ethical codebase.

## 5. Scope & Ethical Boundaries
* **In Scope**: Local scanning engines, mock email upload/input, local URL checking, interactive guided simulations, admin metrics dashboard.
* **Out of Scope**: Real email servers, outbound messaging, user credential collection, active scraping of external sites.

## 6. Core Modules
1. **Email Risk Analyzer**: Detects urgency language, generic salutations, suspicious headers, and mismatching reply-to fields.
2. **URL Trust Analyzer**: Highlights homograph attacks, suspicious subdomains, and deceptive TLDs.
3. **Controlled Simulation Lab**: Interactive mock inbox interface containing training scenarios.
4. **Awareness Feedback Engine**: Immediate tooltips and explanations pointing out red flags.
5. **Admin Dashboard**: Charting metrics (pass/fail rate per scenario, average analysis scores).

## 7. System Workflow
```
[User Input: Email/URL] ──> [Rule Engine] ──> [Risk Score & Red Flags] ──> [Feedback Engine]
                                                                                │
[Controlled Simulation] ──────────────────> [User Action Logs] ───────────────> [Admin Dashboard]
```

## 8. Backend API Plan (FastAPI)
* `POST /api/analyze/email`: Scans email text and headers, returns flags and score.
* `POST /api/analyze/url`: Validates domain structure and flags visual spoofing.
* `GET /api/simulations/scenarios`: Returns list of educational scenarios.
* `POST /api/simulations/submit`: Saves simulation results.
* `GET /api/dashboard/stats`: Returns aggregated data for charts.

## 9. Frontend Page Plan (React)
* `/`: Dashboard showing system status, quick scans, and quick actions.
* `/email-analyzer`: Analyzer interface with highlighted red flags.
* `/url-analyzer`: Visual URL inspect tool.
* `/simulation-lab`: Interactive mock inbox showing safe and phishing simulations.
* `/admin`: Metrics panel with charts and scenario stats.
* `/about`: Methodology explanation, safety controls, and internship details.

## 10. Data Plan
* Local JSON structure representing:
  * Scenarios configuration.
  * Rules registry.
  * User simulation attempt history (for mock dashboard generation).

## 11. Testing Plan
* Automated backend unit tests for risk calculation scoring.
* Integration verification for FastAPI API endpoints.
* Quality checks for frontend responsiveness and accessibility.

## 12. Screenshot Checklist
* Refer to [screenshot-checklist.md](file:///d:/Internship%20Project/mirage-cyber-awareness-system/docs/screenshot-checklist.md) for the exact visual requirements.

## 13. 5-Day Execution Roadmap
* **Day 1**: Planning, folder structure creation, documentation, safety verification. (Completed)
* **Day 2**: Backend API development (FastAPI), email/URL scanner rules, simulation data setup.
* **Day 3**: Frontend UI foundation (React + Tailwind layout), Navigation, Email Analyzer page.
* **Day 4**: URL Analyzer, Simulation Lab UI, Admin Dashboard charts integration.
* **Day 5**: Testing, debugging, documentation finalization, report generation.
