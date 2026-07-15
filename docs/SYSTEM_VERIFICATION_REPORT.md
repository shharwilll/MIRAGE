# System Verification Report

This document records the system verification and QA testing run performed on **MIRAGE** to confirm that the backend APIs, authentication sessions, and React frontend operate correctly and safely.

---

## 1. Verification Details

*   **Date/Time of Verification**: 2026-06-26 13:55:00 (Local Time)
*   **Tester**: Sharwil Bhujbal, Third Year Student, School of Computing
*   **Institution**: MIT ADT University
*   **Verification Mode**: Manual browser inspection + Automated unit tests suite

---

## 2. Server Status Diagnostics

### Backend Server Status
*   **Runtime Server**: FastAPI hosted via Uvicorn on local port 8000.
*   **Metadata Check (`GET /`)**:
    *   *Result*: HTTP 200 OK. Returns settings metadata and ethical safety warnings.
*   **Swagger API Docs Check (`GET /docs`)**:
    *   *Result*: HTTP 200 OK. Renders the interactive OpenAPI testing interface correctly.

### Frontend Server Status
*   **Runtime Environment**: React SPA hosted via Vite local development server on port 5173.
*   **Compilation Build Check (`npm run build`)**:
    *   *Result*: Success. Bundles HTML, CSS, and JS assets into a deployable `/dist` folder with zero warnings or package compilation errors.

---

## 3. End-to-End Verification Checklists

### A. Authentication Verification
*   [x] **Secure Login Page**: Opens immediately when loading the application.
*   [x] **POST /auth/login (Success)**: Submitting demo credentials `sharwil@mirage.local` / `Mirage@2026` returns a valid JWT access token and user profile object.
*   [x] **POST /auth/login (Failure)**: Submitting incorrect password triggers HTTP 401 Unauthorized and displays a red error warning banner.
*   [x] **Continue as Demo User**: Auto-fills the inputs and logs in successfully.
*   [x] **GET /auth/me (Success)**: Restores active session user profile upon receiving a valid Bearer token.
*   [x] **GET /auth/me (Failure)**: Rejects missing or invalid tokens, returning HTTP 401.
*   [x] **Logout**: Clears cached localStorage tokens and instantly redirects the browser to the login screen.
*   [x] **Protected Routes**: Directly navigating to dashboard paths (e.g. Overview or Analyzers) without logging in redirects the user back to the login page.

### B. Heuristic API Endpoints Verification
*   [x] **POST /analyze-email (Phishing)**: Scans email input and returns high risk rating (score >= 70) alongside matched red flags.
*   [x] **POST /analyze-email (Safe)**: Scans newsletter inputs and returns low risk rating with trust signals.
*   [x] **POST /analyze-url (Risky)**: Correctly identifies Punycode character spoofs and excessive subdomains.
*   [x] **POST /analyze-url (Safe)**: Evaluates clean URLs as safe.
*   [x] **GET /simulation-scenarios**: Fetches the array of 5 interactive training inbox items.
*   [x] **POST /submit-simulation-response**: Grades scenario responses correctly, returning 100 for correct actions and 0 for incorrect selections.
*   [x] **GET /dashboard-summary**: Aggregates mock metrics data for visualization widgets.

### C. Frontend Pages Verification
*   [x] **Overview Page**: Renders the hero description, student credentials card, pipeline steps, and the system status strip.
*   [x] **Email Risk Analyzer**: Sample loading buttons populate input text blocks; analysis query triggers loading overlays and displays the split-screen assessment result.
*   [x] **URL Trust Analyzer**: Scan actions parse input domains and display segment highlights.
*   [x] **Simulation Lab**: Renders the 5 possible decision selections, grading outcomes, missed red flag listings, and guided tips.
*   [x] **Awareness Dashboard**: Renders aggregated totals and loads the custom SVG bar charts showing red flag counts.
*   [x] **Methodology / About**: Displays the complete 8 structured sections.
*   [x] **Footer Layout**: Displays copyright text: `© 2026 MIRAGE. Academic Mini Project.`
*   [x] **Copy Cleanliness**: No generic placeholders, no 2024 copyrights, and no references to "Project Intern."

---

## 4. Test Result Summary

### Automated Backend Tests
*   **Test Framework**: Pytest
*   **Total Test Cases**: 22 cases
*   **Passed**: 22 cases
*   **Failed**: 0 cases
*   **Warnings**: 1 deprecation warning from FastAPI TestClient (non-breaking, standard library notification).

### Build Compilation Results
*   **Command**: `npm run build`
*   **Compilation Status**: Successfully completed in 1.45s.
*   **Output Files**:
    *   `dist/index.html` (0.45 kB)
    *   `dist/assets/index-C7ZXaTwD.css` (56.37 kB)
    *   `dist/assets/index-CObI81bj.js` (409.61 kB)

---

## 5. Screenshot Folder Location

*   All evaluation screenshots showing verified frontend pages, active login states, and pytest execution reports are saved inside:
    `screenshots/` directory (located in the workspace root).

---

## 6. Issue Resolution Registry

### Issues Found & Fixed
1.  **Issue**: `passlib[bcrypt]` throws compatibility errors on Python 3.12+ (AttributeError for `__about__` in the bcrypt module).
    *   *Fix*: Bypassed the deprecated `passlib` wrapper context, rewriting the authentication hashing utilities in `backend/app/auth/security.py` to use the standard Python `bcrypt` library directly. Tests now pass cleanly on Python 3.12.
2.  **Issue**: Visual mismatch in Simulation Lab between custom action labels and backend expected fields.
    *   *Fix*: Mapped UI selections to backend parameters (e.g. mapping "Report as suspicious" to "Report as Phishing") inside the client's submit handlers. Replaced backend string references dynamically at runtime to show consistent UI terminology.

### Remaining Issues
*   *None*. All modules are fully functional and pass verification checks.

---

## 7. Final Readiness Status

**Ready for Evaluation**: Yes. MIRAGE meets all functional requirements, security specifications, and design criteria. The codebase is complete, automated tests pass, and the application is ready for evaluation.
