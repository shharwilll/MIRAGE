# Technology Stack and Tools Used

## Project Details

* **Project Name**: MIRAGE
* **Full Title**: MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System
* **Developed By**: Sharwil Bhujbal
* **Academic Details**: Third Year Student, School of Computing
* **Institution**: MIT ADT University
* **Internship Type**: Training + Mini Project Summer Internship
* **Year**: 2026

---

## Frontend Technologies

* **React (v18.3.1)**:
  * *What it is*: A declarative, component-based JavaScript library for building interactive user interfaces.
  * *Where it is used*: Used as the core framework for the MIRAGE single-page application (SPA). Every page view (Overview, Email Risk Analyzer, URL Trust Analyzer, Controlled Simulation Lab, Awareness Dashboard, Methodology) is built using React components.
  * *Why it was selected*: It provides a highly responsive UI state machine, allowing seamless real-time visual updates (such as score dial transitions and inbox threat alert selections) without full-page reloads.
* **Vite (v5.3.1 / v8.1.0)**:
  * *What it is*: A modern, extremely fast frontend build tool and dev server.
  * *Where it is used*: Acts as the compilation, hot-reloading dev environment, and production builder for the React client.
  * *Why it was selected*: Vite offers sub-second hot module replacement (HMR), making development and visual parity testing against Stitch design mockups highly efficient compared to legacy Webpack setups.
* **Tailwind CSS (v4.0.0)**:
  * *What it is*: A utility-first CSS framework designed for rapid layout styling.
  * *Where it is used*: Handles all styling, canvas background fills (`bg-[#0B0F19]`), glassmorphic panels (`backdrop-blur-lg bg-[#151D30]/65`), neon borders (`border-cyan-500/25`), and responsive flex/grid alignments.
  * *Why it was selected*: It enables exact visual parity with the approved Stitch design guidelines. Using Tailwind utility tokens ensures that borders, text colors, and risk accents stay perfectly consistent across pages.
* **JavaScript / JSX**:
  * *What it is*: The standard scripting language of the web, coupled with JSX syntax that allows writing HTML-like tags directly inside JavaScript files.
  * *Where it is used*: Powering all frontend application logic, including form parsing, state tracking, and REST API fetch handlers.
  * *Why it was selected*: It is the native standard for React developments, offering readability and a structured file organization.
* **Fetch API**:
  * *What it is*: The browser's native promise-based interface for making HTTP requests.
  * *Where it is used*: Encapsulated inside `frontend/src/services/api.js` and `frontend/src/auth/authService.js` to communicate with the local FastAPI endpoints.
  * *Why it was selected*: Eliminates the need for external wrapper packages like Axios, keeping the production bundle light, stable, and dependency-free.
* **Custom SVG Charting Logic**:
  * *What it is*: Native inline Scalable Vector Graphics (SVG) drawn dynamically using React calculations.
  * *Where it is used*: Implements the neon bar charts on the Awareness Dashboard showing Red Flag frequencies.
  * *Why it was selected*: Using inline SVGs styled with Tailwind and animated via Framer Motion avoids the bundle overhead and instability of external charting packages (like Recharts) while ensuring high contrast, sharp rendering, and perfect alignment with the dark cybersecurity theme.
* **Lucide React (v0.344.0)**:
  * *What it is*: An open-source icon kit designed for clean UI visuals.
  * *Where it is used*: Provides vector icons (e.g. `Shield`, `Mail`, `Link`, `Terminal`, `BarChart3`, `LogOut`) for the navigation bar, buttons, and alert status panels.
  * *Why it was selected*: Provides pixel-perfect, modern, lightweight icons that support customizable stroke widths and colors.
* **Framer Motion (v11.0.8)**:
  * *What it is*: A declarative production-ready React animation library.
  * *Where it is used*: Used for page tab transitions (fade-in, slide-up), list entries stagger loads, card elevation hover effects, and warning overlays.
  * *Why it was selected*: It provides smooth, hardware-accelerated animations that give the interface a premium, polished, cyber-console feel.

---

## Backend Technologies

* **Python (v3.12.5)**:
  * *What it is*: A high-level, highly readable programming language widely used in cybersecurity, data science, and web APIs.
  * *Where it is used*: The core language executing all backend scoring algorithms, text parsing logic, and automated pytest cases.
  * *Why it was selected*: Python is the standard language of the MIT ADT University School of Computing curriculum and supports clean string manipulations for rule-based heuristics.
* **FastAPI (v0.110.0 / v0.138.1)**:
  * *What it is*: A modern, fast (high-performance) web framework for building APIs with Python 3.8+ based on standard Python type hints.
  * *Where it is used*: Defines the REST API endpoints (`/analyze-email`, `/analyze-url`, `/simulation-scenarios`, `/submit-simulation-response`, `/dashboard-summary`, and `/auth/*`).
  * *Why it was selected*: It automatically generates interactive Swagger OpenAPI documentation and compiles request/response validation dynamically, ensuring a strict, type-safe API contract.
* **Uvicorn (v0.28.0 / v0.49.0)**:
  * *What it is*: An ASGI (Asynchronous Server Gateway Interface) web server implementation for Python.
  * *Where it is used*: Acts as the local runtime server hosting the FastAPI application.
  * *Why it was selected*: It provides high-concurrency, asynchronous execution, and automated hot-reloading on code changes.
* **Pydantic (v2.6.0 / v2.13.4)**:
  * *What it is*: A data validation and settings management library using Python type annotations.
  * *Where it is used*: Declares all request payloads and response models in `backend/app/models.py`.
  * *Why it was selected*: It enforces strict input verification at the API boundary, rejecting invalid payloads (like missing email parameters) before they touch the internal detection engines.
* **CORS Middleware**:
  * *What it is*: Cross-Origin Resource Sharing security configuration.
  * *Where it is used*: Configured in `backend/app/main.py` to allow the React client (port 5173) to securely query the FastAPI server (port 8000).
  * *Why it was selected*: Necessary to bypass browser CORS origin blocks during local sandbox execution.
* **JSON File / In-Memory Mock Storage**:
  * *What it is*: Lightweight key-value structures.
  * *Where it is used*: Stores static datasets for mock emails, mock URLs, and simulation scenario logs in `backend/app/data/`.
  * *Why it was selected*: Since the project is a controlled educational sandbox utilizing static mock sets, it avoids the setup complexity of database servers, ensuring the system remains completely self-contained and run-ready on any machine.

---

## Authentication Technologies

* **JSON Web Tokens (JWT)**:
  * *What it is*: A stateless, compact, URL-safe means of representing claims to be transferred between two parties.
  * *Where it is used*: Encapsulates the active demo session. Upon successful login, the server issues a JWT token containing the user email (`sub: sharwil@mirage.local`) signed with a local key.
  * *Why it was selected*: It implements standard, stateless, modern token-based session management, mirroring real-world secure access implementations.
* **Direct Cryptographic bcrypt Hashing**:
  * *What it is*: A standard password hashing function based on the Blowfish cipher, incorporating a salt to protect against dictionary attacks.
  * *Where it is used*: Used in `backend/app/auth/security.py` to verify passwords.
  * *Why it was selected*: Direct `bcrypt` library usage was chosen to ensure complete compatibility and error-free execution on Python 3.12, avoiding legacy bugs present in older Python wrapper frameworks like `passlib`.
* **python-jose (v3.3.0 / v3.5.0)**:
  * *What it is*: A JavaScript Object Signing and Encryption (JOSE) implementation in Python.
  * *Where it is used*: Encodes and decodes the JWT access tokens on the server.
  * *Why it was selected*: Standard library for JWT signature verification and payload extraction in FastAPI.
* **Stateless Demo User System**:
  * *What it is*: A local demo credentials validator.
  * *Where it is used*: Validates entries against the profile loaded in `backend/app/auth/demo_user.py`.
  * *Why it was selected*: Aligns with internship evaluation requirements by offering instant verification against pre-seeded student profile credentials without requiring a persistent database signup flow.
* **Protected Routes Context**:
  * *What it is*: An authorization wrapper.
  * *Where it is used*: Implemented in `frontend/src/auth/ProtectedRoute.jsx` to guard dashboard sub-pages.
  * *Why it was selected*: Guarantees that users cannot view analysis outputs or run simulations without first verifying a token session, automatically redirecting intruders to the Secure Login page.
* **LocalStorage Token Caching**:
  * *What it is*: Web browser key-value client storage.
  * *Where it is used*: Stores the active session token (`mirage_token`) and profile payload (`mirage_user`) on the client.
  * *Why it was selected*: Persists the logged-in state across browser tab refreshes for a seamless user experience during evaluations.
* **Zero Plaintext Storage**:
  * *What it is*: Ethical security constraint.
  * *Where it is used*: The password `Mirage@2026` is never written or stored in plaintext on the backend; only its pre-computed bcrypt hash string is stored.
  * *Why it was selected*: Adheres to cybersecurity best practices, guaranteeing that a leak of the source files will never expose raw credentials.

---

## Testing Technologies

* **Pytest (v8.0.0 / v9.1.1)**:
  * *What it is*: A framework that makes it easy to write simple and scalable test suites.
  * *Where it is used*: Validates all backend tests under `backend/tests/`.
  * *Why it was selected*: Provides clean, simple assertions and detailed reports of test failures.
* **FastAPI TestClient**:
  * *What it is*: A testing client built on top of `httpx` to trigger mock requests.
  * *Where it is used*: In `tests/test_api.py` and `tests/test_auth.py` to assert API routing returns correct JSON payloads and status codes.
  * *Why it was selected*: Allows fast, in-memory testing of web endpoints without booting up the live Uvicorn port.
* **Vite Compile Verification**:
  * *What it is*: Production build bundling validator.
  * *Where it is used*: Run via `npm run build` in the `frontend/` directory.
  * *Why it was selected*: Verifies that the entire React codebase compiles successfully, checking for missing imports, syntax discrepancies, and asset conflicts before staging.

---

## Design and UI Tools

* **Google Stitch**:
  * *What it is*: The visual design language, color guidelines, and grid blueprint for the interface.
  * *Where it is used*: Acts as the master style sheet specifying dark navy panels, electric cyan glows, and typography sizes.
  * *Why it was selected*: Establishes a professional, high-end design framework that moves the app away from typical amateur or plain-bootstrap layouts.
* **Antigravity**:
  * *What it is*: The agentic AI pair programming tool.
  * *Where it is used*: Coordinates codebase refactoring, files generation, and quality verification.
  * *Why it was selected*: Streamlines rapid iterations, ensuring that files conform to strict formatting and naming standards.
* **Tailwind Custom Tokens**:
  * *What it is*: Hex-derived tailored CSS configs.
  * *Where it is used*: Set inside `frontend/tailwind.config.js` to establish brand theme colors.
  * *Why it was selected*: Keeps visual layout codes clean by enabling semantic utilities (e.g. `border-mutedBorder`) instead of repeating raw hex values.

---

## Dataset and Simulation Data

*   **CSV Dataset Layer**: Contains 30 sanitized educational email samples (15 phishing-like, 15 safe), 30 sanitized URL samples (15 risky-like, 15 safe), and 8 controlled simulation scenarios stored in RFC 4180 compliant CSV files under the `datasets/` root folder.
*   **Pure-Python Dataset Loader**: Developed a self-contained loader utility in `backend/app/data/dataset_loader.py` that reads, parses JSON array columns, and compiles metrics for the dataset layer without requiring database services or external network requests.
*   **Controlled Simulation Scenarios**: 8 sandboxed scenarios (scholarships, password expiry, delivery fees, recruitment bait, cloud storage, bursar alerts) demonstrating threat vectors paired with learning tips.
*   **Ethical Isolation Rationale**: Real phishing datasets contain active malicious links and payloads. MIRAGE utilizes dummy, sanitized CSV datasets where all hyperlinks resolve strictly to reserved test domains (`.example`, `.test`), guaranteeing 100% safety.


---

## Development Workflow

1.  **Planning and Documentation**: Generated code instructions, safety boundaries (`AGENTS.md`), and system blueprints in `docs/` before starting coding.
2.  **Backend Implementation**: Wrote parsing algorithms, regex keyword validators, and API structures in Python FastAPI.
3.  **Testing Phase**: Developed 14 initial backend tests verifying URL segment splits, email heuristic scans, and scenario grading logic.
4.  **Frontend Implementation**: Coded the core layout views, forms, loading animations, and SVG charts in React + Tailwind.
5.  **Stitch Visual Parity Pass**: Overhauled all cards, dials, grids, and overlays to match the dark cyber-console aesthetic.
6.  **Authentication Implementation**: Added JWT token issuance, direct bcrypt checks, protected routing context, and the Secure Login page.
7.  **Final QA**: Re-ran pytest automated tests, executed Vite production build checks, verified manual token invalidations, and recorded log entries.

---

## Run Commands

### Backend Setup
```bash
cd backend
python -m venv .venv
# Activate on Windows PowerShell:
.venv\Scripts\Activate.ps1
# Activate on Linux/macOS:
source .venv/bin/activate
pip install -r requirements.txt
```

### Backend Run
```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### Backend Tests
```bash
pytest tests/
```

### Frontend Setup
```bash
cd frontend
npm install
```

### Frontend Run
```bash
npm run dev
```

### Frontend Build
```bash
npm run build
```
