# Change Log - MIRAGE

| Change ID | Date/Time | File/Module Changed | Description of Change | Reason | Status |
|:---|:---|:---|:---|:---|:---|
| **CHG-001** | 2026-06-25 | Project Setup | Created folder layout and documentation structure. | Baseline setup | Completed |
| **CHG-002** | 2026-06-26 | `backend/requirements.txt` | Added backend dependency packages (fastapi, uvicorn, pydantic, pytest). | Setup environment | Completed |
| **CHG-003** | 2026-06-26 | `backend/app/config.py` | Defined settings configurations. | Settings mapping | Completed |
| **CHG-004** | 2026-06-26 | `backend/app/models.py` | Wrote request/response validation schemas. | Schema safety | Completed |
| **CHG-005** | 2026-06-26 | `backend/app/data/` | Added mock email, url, and scenario configurations. | Static training datasets | Completed |
| **CHG-006** | 2026-06-26 | `backend/app/utils/text_utils.py` | Added regex, domain, and homograph checkers. | String heuristics | Completed |
| **CHG-007** | 2026-06-26 | `backend/app/detection/` | Coded email and url analyzer engines with risk scoring models. | Risk detection logic | Completed |
| **CHG-008** | 2026-06-26 | `backend/app/simulation/` | Created scenario fetching and decision grading rules. | Training sandbox core | Completed |
| **CHG-009** | 2026-06-26 | `backend/app/main.py` | Assembled FastAPI server, endpoints, and CORS setup. | REST API server core | Completed |
| **CHG-010** | 2026-06-26 | `backend/tests/` | Created pytest cases for analytical rules and server routers. | Automated testing suite | Completed |
| **CHG-011** | 2026-06-26 | `backend/README.md` | Documented installation and requests. | Documentation completion | Completed |
| **CHG-012** | 2026-06-26 | `docs/DESIGN_DIRECTION.md` | Created visual design system, token guidelines, and UI component definitions. | Design system outline | Completed |
| **CHG-013** | 2026-06-26 | `frontend/package.json` | Scaffolding Vite React client project. | React setup | Completed |
| **CHG-014** | 2026-06-26 | `frontend/tailwind.config.js` | Configured custom colors for dark navy theme and accents. | Custom theme tokens | Completed |
| **CHG-015** | 2026-06-26 | `frontend/src/components/` | Built reusable components (`PageHeader`, `Navbar`, `Layout`, `RiskBadge`, `ScoreMeter`, `RedFlagList`, `TrustSignalList`, `ResultCard`, `StatCard`, `SimulationCard`, `LoadingState`). | UI components library | Completed |
| **CHG-016** | 2026-06-26 | `frontend/src/pages/` | Created layouts for Home, EmailAnalyzer, UrlAnalyzer, SimulationLab, Dashboard, and Methodology. | UI pages core | Completed |
| **CHG-017** | 2026-06-26 | `frontend/src/services/api.js` | Added Fetch API layer linking client actions to FastAPI. | REST API client layer | Completed |
| **CHG-018** | 2026-06-26 | `frontend/src/data/` | Preloaded sample threat and safe emails/links for 2-minute demo. | Quick load templates | Completed |
| **CHG-019** | 2026-06-26 | `frontend/README.md` | Documented installation and checklist. | Documentation completion | Completed |
| **CHG-020** | 2026-06-26 | Frontend Redesign Pass (v1.1) | Integrated `framer-motion`, added glassmorphic backdrops, glowing SVG rings, layout overhauls for all components/pages. | Visual styling pass | Completed |
| **CHG-021** | 2026-06-26 | `backend/requirements.txt` | Added `passlib[bcrypt]` and `python-jose[cryptography]`. | Session security dependencies | Completed |
| **CHG-022** | 2026-06-26 | `backend/app/auth/` | Created `__init__.py`, `demo_user.py`, `security.py`, and `routes.py`. | Backend JWT auth modules | Completed |
| **CHG-023** | 2026-06-26 | `backend/app/main.py` | Registered the auth endpoints router under `/auth`. | Router registration | Completed |
| **CHG-024** | 2026-06-26 | `backend/tests/test_auth.py` | Added test cases for credentials validation and token verification. | Unit testing coverage | Completed |
| **CHG-025** | 2026-06-26 | `frontend/src/auth/` | Created `authService.js`, `AuthContext.jsx`, and `ProtectedRoute.jsx`. | Frontend authentication flow | Completed |
| **CHG-026** | 2026-06-26 | `frontend/src/pages/SecureLogin.jsx` | Built futuristic, premium two-column secure login dashboard portal. | Auth interface screen | Completed |
| **CHG-027** | 2026-06-26 | Layouts, Navbar, Pages | Updated copyrights (2026), student cards, and sections labels. | Brand alignment pass | Completed |
| **CHG-028** | 2026-06-26 | `docs/TECH_STACK_AND_TOOLS_USED.md` | Created tech stack specifications and workflow outline. | Academic requirement | Completed |
| **CHG-029** | 2026-06-26 | `docs/PROJECT_EXPLANATION_FOR_VIVA.md` | Compiled 20+ question answer guides and pitch summary. | Oral defense preparation | Completed |
| **CHG-030** | 2026-06-26 | `docs/AUTHENTICATION_AUDIT.md` | Audited session token flows and bcrypt hashing controls. | Security design audit | Completed |
| **CHG-031** | 2026-06-26 | `docs/SYSTEM_VERIFICATION_REPORT.md` | Documented Uvicorn/Vite run status, unit testing, and compilation results. | Final QA report | Completed |
| **CHG-032** | 2026-06-26 | `docs/screenshot-checklist.md` | Added auth and Swagger screenshot checklist markers. | Checklist expansion | Completed |
| **CHG-033** | 2026-06-26 | `backend/app/utils/rate_limiter.py` | Implemented in-memory sliding window rate limiter. | Automated attack protection | Completed |
| **CHG-034** | 2026-06-26 | `backend/app/auth/security.py` | Configured secret key dynamic environment loading. | Configuration hardening | Completed |
| **CHG-035** | 2026-06-26 | `backend/app/main.py` & `backend/app/auth/routes.py` | Integrated rate limiters, HTTP security headers, and cache control middleware. | API security gateway | Completed |
| **CHG-036** | 2026-06-26 | `.env.example` | Added environment variables template. | Setup documentation | Completed |
| **CHG-037** | 2026-06-26 | `frontend/src/components/Layout.jsx` | Updated copyright footer and privacy alert popup. | Frontend brand and disclosure | Completed |
| **CHG-038** | 2026-06-26 | `docs/` Security Audits | Created 7 security audit files (API response, security headers, OWASP review, Injection/XSS/Auth, rate limiting, dependencies, final report). | Defensive documentation | Completed |
| **CHG-039** | 2026-06-26 | `datasets/` CSV Files | Created email_samples, url_samples, and simulation_scenarios CSV files. | Safe educational dataset layer | Completed |
| **CHG-040** | 2026-06-26 | `backend/app/data/dataset_loader.py` | Built CSV parser and stats compiling functions. | Non-persistent loader utility | Completed |
| **CHG-041** | 2026-06-26 | `backend/app/main.py` | Added GET /dataset-summary route handler. | Dataset API endpoint | Completed |
| **CHG-042** | 2026-06-26 | `backend/tests/test_dataset_loader.py` | Added unit tests validating loader metrics. | Test suite coverage | Completed |
| **CHG-043** | 2026-06-26 | `frontend/src/services/api.js` & `Dashboard.jsx` | Integrated API call and created the Sanitized Dataset Card. | Frontend metrics dashboard | Completed |
| **CHG-044** | 2026-06-26 | `docs/` Dataset Audits | Published DATASET_DOCUMENTATION.md and DATASET_TESTING_SUMMARY.md. | Educational dataset reporting | Completed |
| **CHG-045** | 2026-06-26 | `start.bat` | Created automated startup script checking venv and node modules. Hardened with DP0 routing, diagnostic logging, and separate cmd launch working folders. | System orchestration | Completed |
| **CHG-046** | 2026-06-26 | `end.bat` | Created automated shutdown script performing port-to-PID lookup. Hardened with DP0 routing. | System orchestration | Completed |
| **CHG-047** | 2026-06-26 | `docs/STARTUP_GUIDE.md` | Authored full startup guides and troubleshooting steps. | Academic documentation | Completed |
| **CHG-048** | 2026-06-26 | `README.md` | Appended One-click startup instructions and status update. | Root readme update | Completed |
| **CHG-049** | 2026-06-26 | Batch Scripts Deletion & Running Guide | Removed `start.bat`, `end.bat`, `docs/STARTUP_GUIDE.md`, and `logs/` directory. Restored root `README.md` and created [RUN_GUIDE.md](file:///d:/Internship%20Project/mirage-cyber-awareness-system/RUN_GUIDE.md). | Complete removal of automated start/end elements and creation of manual run instructions | Completed |





