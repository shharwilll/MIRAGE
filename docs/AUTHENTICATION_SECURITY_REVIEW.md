# Authentication Security Review

This document audits the cryptographic integrity, session lifecycle, and route protections implemented in **MIRAGE**.

---

## 1. Authentication Flow Summary

1.  **Request**: The client sends a JSON payload containing `email` and `password` to `POST /auth/login`.
2.  **Verification**: The server hashes the incoming password and compares it against the stored bcrypt hash.
3.  **Token Issuance**: If valid, the server signs a JWT containing the subject claim `sub` set to `sharwil@mirage.local` and an expiration claim `exp` set to 120 minutes (2 hours).
4.  **Client Caching**: The client stores the token in `localStorage` as `mirage_token`.
5.  **Headers Injection**: Subscriptions and API calls inject the token in the request header:
    `Authorization: Bearer <token>`
6.  **Profile Retrieval**: The client queries `GET /auth/me` to fetch and render student profile details.

---

## 2. Cryptographic Hardening

*   **Bcrypt Hashing**: The password hash is calculated using a work factor of 12. Bcrypt incorporates a randomized salt, preventing rainbow-table dictionary attacks.
*   **No Password Exposure**: The `/auth/login` and `/auth/me` endpoints restrict JSON serialization to the `UserProfile` schema, ensuring that the password hash is never exposed to the frontend.
*   **Token Signatures**: The JWT token utilizes the `HS256` symmetric signing algorithm. The signature is validated by the server on every request to `/auth/me` to prevent session tampering.

---

## 3. Route Guard Enforcement

*   **Front-End Protection**: React routes are wrapped in the `ProtectedRoute` context. If no token is detected, React blocks the layout and renders the `SecureLogin` console page.
*   **Generic Error Messages**: Failed logins return a generic error: `"Invalid credentials. Verify your email or password."`. This prevents username enumeration attacks by not indicating whether the email exists.
*   **Logout Mechanism**: Clicking the Logout button triggers a local cache purge (`localStorage.removeItem`), removing access tokens and user profile strings.

---

## 4. Ethical Framing vs. Phishing Risk

Because MIRAGE is a cybersecurity training tool, the login page has been hardened to prevent it from looking like a phishing page:
*   **Branding & Context**: It displays clear warnings that the app is an educational sandbox, displaying status chips such as `Ethical simulation` and `No credential collection`.
*   **Credentials Helper**: The demo credentials are listed directly in the evaluation helper banner, alongside a **Continue as Demo User** button to bypass manual entry, ensuring the form cannot be misused to harvest real credentials.

---

## 5. Production Auth Upgrades

To transition from local demo authentication to production-ready enterprise security:
1.  **Database Integration**: Bind credentials validation to a relational database schema.
2.  **HttpOnly Cookies**: Store JWTs in `HttpOnly`, `Secure`, `SameSite=Strict` cookies to block token theft via Cross-Site Scripting (XSS).
3.  **Token Rotation**: Implement short-lived Access Tokens (e.g. 15 minutes) paired with secure Refresh Tokens.
