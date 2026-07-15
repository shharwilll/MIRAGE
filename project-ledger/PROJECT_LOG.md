# Project Log - MIRAGE

## 2026-06-25
* **Project Topic Selected**: Phishing Attack Simulation and Detection.
* **Reframing**: Project reframed into a controlled ethical cybersecurity awareness system.
* **Working Name Selected**: `MIRAGE` (*Mocked Interaction Risk Analysis and Guided Education*).
* **Full Title Selected**: `MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System`.
* **First Task**: Create project structure, documentation, safety rules, and planning files.
* **Status**: Application coding not started yet.
* **Work Completed**:
  * Established directory structure framework.
  * Created `AGENTS.md`, `README.md`, and `.gitignore`.
  * Created core documentation files in `docs/` (`project-blueprint.md`, `project-synopsis.md`, `problem-statement.md`, `methodology.md`, `system-architecture.md`, `module-breakdown.md`, `testing-plan.md`, `testing-report.md`, `screenshot-checklist.md`, `weekly-task-record.md`, `internship-report-outline.md`, `final-report-draft.md`).
  * Created `project-ledger/` setup.

## 2026-06-26
* **Task**: Build the backend core core endpoints, models, data models, logic engine, and test files.
* **Status**: Backend core implementation complete.
* **Work Completed**:
  * Added `backend/requirements.txt`.
  * Created `backend/app/config.py` for global settings and ethical declaration.
  * Created `backend/app/models.py` mapping inputs and outputs schemas using Pydantic.
  * Added static datasets under `backend/app/data/` for mock emails, mock URLs, and the 5 simulation scenarios.
  * Created `backend/app/utils/text_utils.py` containing domain parser, punycode checking, and keyword helpers.
  * Coded rule-based risk compilation engines in `backend/app/detection/risk_scoring.py`, `backend/app/detection/email_analyzer.py`, and `backend/app/detection/url_analyzer.py`.
  * Developed sandbox simulation controllers in `backend/app/simulation/scenarios.py` and `backend/app/simulation/awareness_scoring.py`.
  * Created FastAPI server in `backend/app/main.py`.
  * Formulated complete tests suite in `backend/tests/` verifying analyzer score classifications and API models status.
  * Updated `backend/README.md`.
  * Created `docs/DESIGN_DIRECTION.md` specifying visual system, typography, page layouts, and component structures.
  * Built frontend v1 client application inside `frontend/` using React, Vite, and Tailwind CSS.
  * Connected frontend modules (Home, Email Analyzer, URL Analyzer, Simulation Lab, Dashboard, Methodology) to the local FastAPI backend APIs.
  * Updated `frontend/README.md`.
  * **Frontend Redesign Pass (v1.1)**:
    * Integrated `framer-motion` for transitions, fade-ins, and scale lifts.
    * Upgraded `Navbar` and `PageHeader` with glassmorphic backgrounds and glow accents.
    * Rewrote `ScoreMeter` as a glowing, circular SVG indicator with tick lines and count-up animations.
    * Redesigned `ResultCard` and lists (`RedFlagList`, `TrustSignalList`) to display clean cards and separate warning panels.
    * Reconstructed `SimulationLab` mock inbox layout, adding an "Action Terminal" and slider progress indicators.
    * Upgraded the `Dashboard` and `Home` to include custom SVG neon charts and structured metrics highlights, ensuring complete screenshot-readiness.

## 2026-06-26 (Authentication & Stitch Design Pass)
* **Task**: Integrate secure local JWT demo session authentication and align all frontend modules with final branding specs.
* **Status**: Complete and verified.
* **Work Completed**:
  * Installed `passlib[bcrypt]` and `python-jose[cryptography]` backend libraries.
  * Added JWT auth routes under `backend/app/auth/` containing token generation and verification endpoints.
  * Stored only the bcrypt hash of the demo password (`Mirage@2026`) in `backend/app/auth/demo_user.py` to prevent plaintext exposures.
  * Developed `backend/tests/test_auth.py` verifying successful/failed login and token profile retrieval.
  * Constructed `frontend/src/auth/` context provider (`AuthContext`), API helpers (`authService`), and router guard (`ProtectedRoute`).
  * Created `frontend/src/pages/SecureLogin.jsx` conforming to a premium cyber console design.
  * Updated navigation header with active user labels and a session logout button.
  * Cleaned up copyrights to 2026 and matched all page branding cards to MIT ADT University and student info.
  * Aligned Methodology sections and Simulation Lab actions with user constraints.
  * Verified 22/22 pytest pass status and successfully compiled the Vite production bundle.

## 2026-06-26 (Final System Verification and Explanation Documentation)
* **Task**: Perform a complete system verification and compile detailed technology guides, viva explanations, auth security audits, and screenshot checklists.
* **Status**: Complete and verified.
* **Work Completed**:
  * Created `docs/TECH_STACK_AND_TOOLS_USED.md` specifying technology stacks, selection rationale, dataset designs, and commands.
  * Created `docs/PROJECT_EXPLANATION_FOR_VIVA.md` compiling 20+ likely evaluator questions, answers, scoring models, and 60-second elevator pitches.
  * Created `docs/AUTHENTICATION_AUDIT.md` detailing token-based security and password hashing.
  * Created `docs/SYSTEM_VERIFICATION_REPORT.md` validating server diagnostic status, Pytest results, and build bundle compilations.
  * Updated `docs/screenshot-checklist.md` to reflect authentication screens, and verified backend tests pass suite.

## 2026-06-26 (Security Hardening and Comprehensive Auditing Pass)
* **Task**: Perform security audit and code hardening pass for the complete MIRAGE project.
* **Status**: Complete and verified.
* **Work Completed**:
  * Implemented an in-memory sliding window IP-based rate limiter (`InMemoryRateLimiter`) in `backend/app/utils/rate_limiter.py` to protect auth, scan, and simulation submission endpoints.
  * Secured JWT configuration by loading the signing secret from the environment with development fallback.
  * Added custom FastAPI middleware to inject HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
  * Implemented cache control overrides (`no-store, no-cache`) on all `/auth/*` paths.
  * Hardened frontend footer with MIT ADT copyright and implemented the Privacy policy disclosure modal trigger.
  * Created 7 additional security audit files in `docs/`: `API_RESPONSE_SECURITY_AUDIT.md`, `SECURITY_HEADERS_AUDIT.md`, `OWASP_BASIC_SECURITY_REVIEW.md`, `INJECTION_XSS_AUTH_REVIEW.md`, `RATE_LIMITING_REVIEW.md`, `DEPENDENCY_SECURITY_CHECK.md`, and `FINAL_SECURITY_AUDIT_REPORT.md`.

## 2026-06-26 (Sanitized Dataset Layer Integration)
* **Task**: Integrate a safe, sanitized, project-specific dataset layer and loader for MIRAGE.
* **Status**: Complete and verified.
* **Work Completed**:
  * Compiled 30 sanitized email samples in `datasets/email_samples.csv` across 10 categories (balanced safe/phishing).
  * Compiled 30 sanitized URL samples in `datasets/url_samples.csv` across 8 categories (balanced safe/risky).
  * Compiled 8 controlled educational simulation scenarios in `datasets/simulation_scenarios.csv`.
  * Wrote `backend/app/data/dataset_loader.py` providing parser methods and statistics compiling without database configurations.
  * Registered the `GET /dataset-summary` route in `backend/app/main.py`.
  * Added unit test coverage in `backend/tests/test_dataset_loader.py`.
  * Updated the React frontend dashboard service and pages with a Sanitized Training Dataset Registry overview panel.
  * Published dataset design documentation under `docs/DATASET_DOCUMENTATION.md` and `docs/DATASET_TESTING_SUMMARY.md`.

## 2026-06-26 (Automated Startup and Shutdown Scripts)
* **Task**: Create and fix Windows startup and shutdown batch files in the main project root.
* **Status**: Complete and verified.
* **Work Completed**:
  * Created and hardened `start.bat` with directory routing (`cd /d "%~dp0"`), diagnostic checks, and separate console windows `/d` working folders to prevent spaces/quotes crash.
  * Added diagnostic logging to `logs/startup.log` documenting folder structures, environments, and launcher parameters.
  * Extended startup delays to 8 seconds to allow Uvicorn initialization before default browser trigger.
  * Created `end.bat` implementing a port-to-PID lookup (via netstat) and termination (taskkill) to release ports 8000 and 5173 without shutting down unrelated processes.
  * Authored `docs/STARTUP_GUIDE.md` detailing usage guidelines and troubleshooting steps.
  * Updated the root `README.md` with startup guides links and current project statuses.

## 2026-06-26 (Removal of Startup and Shutdown Scripts)
* **Task**: Remove all start.bat and end.bat elements from the project.
* **Status**: Complete.
* **Work Completed**:
  * Deleted `start.bat` and `end.bat` from the project root.
  * Deleted `docs/STARTUP_GUIDE.md` from the documentation directory.
  * Removed the temporary `logs/` directory and `startup.log`.
  * Restored `README.md` to remove any references to automated scripts.
  * Created `RUN_GUIDE.md` in the project root containing complete step-by-step commands to run the backend and frontend.
  * Cleaned up project ledger files to document the removal phase.





