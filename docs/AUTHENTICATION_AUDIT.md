# Authentication Security Audit

This document conducts a detailed security audit of the authentication system implemented in **MIRAGE**. It outlines the cryptographic design, token transmission flow, session validation controls, and ethical boundaries.

---

## 1. Authentication Flow Summary

The diagram below details the stateless login and request validation pipeline:

```mermaid
sequenceDiagram
    autonumber
    actor User as Student / Evaluator
    participant Client as React Client (Port 5173)
    participant Server as FastAPI Server (Port 8000)

    User->>Client: Open Application (Checks LocalStorage)
    Note over Client: Token missing: redirect to /login
    User->>Client: Click "Continue as Demo User" or Enter credentials
    Client->>Server: POST /auth/login (email, password)
    Note over Server: bcrypt.checkpw(plain_password, password_hash)
    Server-->>Client: Returns JWT Access Token + Profile payload
    Note over Client: Cache token in LocalStorage
    Client->>Client: Redirect to /overview (Active Session)
    Client->>Server: GET /auth/me (Authorization: Bearer <token>)
    Server-->>Client: HTTP 200 OK (Restores user session)
```

---

## 2. Demo Credentials

For academic grading and test runs, a single local demo user is configured:
*   **Authorized Email**: `sharwil@mirage.local`
*   **Authorized Password**: `Mirage@2026`

---

## 3. Authentication Architecture & Files

The auth system is modularized across the backend and frontend:

### Backend Files
*   [`backend/app/auth/demo_user.py`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/app/auth/demo_user.py): Stores user profile details (Name, Email, Academic Details, Institution) and the pre-computed bcrypt password hash.
*   [`backend/app/auth/security.py`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/app/auth/security.py): Contains security utilities. Handles password verification using raw `bcrypt` and JWT token creation/decoding using `python-jose`.
*   [`backend/app/auth/routes.py`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/app/auth/routes.py): Defines the FastAPI router routing POST requests to `/auth/login`, GET requests to `/auth/me`, and POST requests to `/auth/logout`.
*   [`backend/app/main.py`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/app/main.py): Imports and registers the APIRouter.
*   [`backend/tests/test_auth.py`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/tests/test_auth.py): Unit test suite verifying successful/failed login outputs, session validation, and logout responses.

### Frontend Files
*   [`frontend/src/auth/authService.js`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/auth/authService.js): Service class coordinating login submissions, token storage, and session clearance.
*   [`frontend/src/auth/AuthContext.jsx`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/auth/AuthContext.jsx): React context provider that wraps the app tree, broadcasting user states.
*   [`frontend/src/auth/ProtectedRoute.jsx`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/auth/ProtectedRoute.jsx): Route guard protecting pages, redirecting unauthenticated requests.
*   [`frontend/src/pages/SecureLogin.jsx`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/pages/SecureLogin.jsx): Two-column secure login page.
*   [`frontend/src/components/Navbar.jsx`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/components/Navbar.jsx): Renders profile details and Logout button.
*   [`frontend/src/services/api.js`](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/src/services/api.js): Injects `Authorization: Bearer <token>` in the headers.

---

## 4. Cryptographic Hashing Analysis

### Zero Plaintext Storage
The plain password `Mirage@2026` is **never written or stored** on the server.
Instead, we store its pre-computed bcrypt hash:
`$2b$12$xyU1pOt10rDl5a90mELdSOWruwrDo9F9UGjR1DgXhKl7EdPJejZFa`

### How Bcrypt Hashing Works
Bcrypt utilizes a salt and key derivation process based on the Blowfish cipher:
1.  **Gensalt**: A random 16-byte salt is generated.
2.  **Work Factor (Cost)**: Configured at `12` rounds, requiring $2^{12}$ iterations, which protects against brute-force attacks.
3.  **Password Derivation**: The password and salt are hashed repeatedly, producing a 60-character hash string.

---

## 5. Token Transmission & Storage

1.  **State Management**: Upon validation, the server issues a JWT token.
2.  **Payload structure**: The token payload contains:
    ```json
    {
      "sub": "sharwil@mirage.local",
      "exp": 1782410400
    }
    ```
    *`exp` represents the Unix epoch timestamp, set to exactly 120 minutes (2 hours) from token issuance.*
3.  **Storage**: The token is stored inside the browser's `localStorage` as `mirage_token`.
4.  **Transmission**: Client requests read the token from `localStorage` and inject it in the HTTP header:
    `Authorization: Bearer <token>`

---

## 6. Route Protection & Session Invalidation

*   **Front-End Guard**: The React client uses `ProtectedRoute.jsx` as a gatekeeper. If the auth state is empty, React intercepts rendering and displays `SecureLogin.jsx`.
*   **Session Invalidation (Logout)**:
    *   Stateless JWTs cannot be revoked instantly without database blocklists.
    *   To log out, the client deletes `mirage_token` and `mirage_user` from `localStorage`.
    *   The React auth context resets to null, triggering a re-render that returns the user to the login screen.

---

## 7. Ethical Boundaries and Phishing Mitigation

Because MIRAGE is a cybersecurity training platform, it is critical that the login interface **cannot be mistaken for a credential-harvesting page**:

1.  **Academic Context**: The side panel explicitly states:
    *   `MIRAGE: Controlled Phishing Simulation and Digital Trust Risk Analysis System`
    *   `Developed by: Sharwil Bhujbal, MIT ADT University`
2.  **Ethical Chips**: Status chips prominently declare: `Ethical simulation`, `Dummy data only`, `Explainable scoring`, and `No credential collection`.
3.  **Security Notice**: The page states:
    > "MIRAGE uses controlled educational data only. No real credentials are collected for phishing simulation."
4.  **Academic Evaluation Helper**: A dedicated helper block displays the demo credentials (`sharwil@mirage.local` / `Mirage@2026`) and includes a **Continue as Demo User** button to log in automatically, ensuring absolute transparency.
5.  **No External Connections**: Credentials are sent *only* to the local FastAPI port (`http://127.0.0.1:8000/auth/login`). No external APIs or trackers are contacted.

---

## 8. Limitations of Demo Auth & Production Roadmaps

While secure and robust for an academic mini-project, this local authentication has limitations that would be resolved in a production environment:

| Feature | Demo Implementation (Academic) | Production Security Roadmap |
|---|---|---|
| **Database** | Pre-seeded static user configuration | Relational Database (e.g. PostgreSQL) with unique user registrations |
| **Token Storage** | `localStorage` (vulnerable to XSS extraction) | `HttpOnly`, `Secure`, `SameSite=Strict` cookies |
| **Revocation** | Client-side deletion only | Redis-backed token blacklist or short-lived access tokens with refresh tokens |
| **Brute-Force Protection** | None | Rate limiting (slow down requests after 5 failed attempts) using slow-hashing |
| **Secret Key** | Hardcoded development fallback key | Loaded from secure environment variables (`.env`) |
