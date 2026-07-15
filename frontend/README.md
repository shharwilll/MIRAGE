# MIRAGE Frontend Client

This directory contains the React single-page client for **MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System**.

---

## 1. Frontend Purpose
The frontend client provides an explainable dashboard interface designed to:
1.  Run local email and URL risk tests.
2.  Provide a safe inbox environment (Simulation Lab) where users make security decisions.
3.  Offer report-ready analytics visualizations of threat indicators.

---

## 2. Redesign Upgrades (v1.1 Redesign Pass)
To make the dashboard evaluator-worthy and screenshot-ready, we implemented a dedicated styling pass:
*   **Theme & Accents**: Configured deep navy background canvas (`#0B0F19`) and layered card surface layouts (`#151D30`) with neon cyan, amber, and red accent glow panels.
*   **Transitions (Framer Motion)**: Staggered list fade-ins, spring navigation shifts, page tab cross-fades, and smooth alert overlay slides.
*   **Scoring Indicator**: Circular progress meter rendering dynamic color tracks (low risk green to critical warning red) with matching glows.
*   **Simulation Mail Terminal**: Reconstructed webmail sandbox with split-screen alert listing rows, subject avatars, and a dedicated black prompt terminal desk.
*   **Custom Charts Grid**: Pixel-perfect SVG charting for common red flags frequencies, ensuring clean, high-contrast images for reports without heavy external libraries.

---

## 3. Installation & Running Commands

Ensure you have Node.js (v18+) installed.

1.  **Navigate to the frontend directory**:
    ```bash
    cd frontend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run development server**:
    ```bash
    npm run dev
    ```
    The client will start locally at [http://localhost:5173](http://localhost:5173).

---

## 4. Backend Dependency

This React client requires the FastAPI backend services to process heuristic scans and grade simulations. Ensure the backend is active at:
*   `http://127.0.0.1:8000` (FastAPI local base URL)

---

## 5. UI Component Registry
*   `Layout.jsx`: Main shell structure with glowing top accents.
*   `Navbar.jsx`: Glassmorphic navigation header.
*   `PageHeader.jsx`: Page title with left-aligned glows.
*   `RiskBadge.jsx`: Severity tracking pills.
*   `ScoreMeter.jsx`: Neon circular SVG rating gauge.
*   `RedFlagList.jsx` / `TrustSignalList.jsx`: Framer motion animated lists.
*   `ResultCard.jsx`: Double column detailed assessment card.
*   `StatCard.jsx`: KPI summary card with lift transitions.
*   `SimulationCard.jsx`: Threat listing row with initials.
*   `LoadingState.jsx`: High-tech double-ring spinning scanner.

---

## 6. Report Screenshot Checklist
Capture the following states for your final evaluation documentation:
*   [ ] **Home Page**: Initial screen showing full title and pipeline grid layout.
*   [ ] **Email Workbench**: Phishing template parsed showing a High risk rating and red flag warnings.
*   [ ] **URL Inspector**: Deconstructed domain visual segment highlights.
*   [ ] **Inbox client**: Graded feedback overlay on simulation decision.
*   [ ] **Metrics Dashboard**: Completed custom SVG bar charts and health status logs.

---

## 7. Demo Session Authentication
MIRAGE implements a secure, local JWT authentication session before accessing the workbench.

### Demo Credentials
*   **Email**: `sharwil@mirage.local`
*   **Password**: `Mirage@2026`

### Auth Architecture
*   `authService.js`: Interface for communicating with the backend `/auth/` routes and caching session JWT token.
*   `AuthContext.jsx`: React context tracker holding user states.
*   `ProtectedRoute.jsx`: Component routing guard that intercepts unauthenticated requests and redirects to `SecureLogin.jsx`.
