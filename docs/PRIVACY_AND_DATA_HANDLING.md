# Privacy and Data Handling Policy

This document details the data lifecycle, data types collected, and processing constraints of **MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*), demonstrating its safe educational isolation.

---

## 1. What Data MIRAGE Collects

For operations and analysis, MIRAGE parses the following user-submitted parameters locally:
1.  **Email Analyzer Inputs**: Email sender string, subject line, body text, links list, and attachment name strings.
2.  **URL Analyzer Inputs**: A single link address string to deconstruct.
3.  **Controlled Simulation Lab Choices**: Selected responses to mock phishing prompts (e.g. *Report as suspicious*).
4.  **Login Credentials**: Demonstration logins (`email` and `password`) entered at the access control page.

---

## 2. What Data MIRAGE Does NOT Collect

In accordance with strict ethical guidelines, the application **never** accesses, transmits, or records:
*   Real user credentials, corporate access passwords, or active API keys.
*   Production email server feeds or active SMTP mailboxes.
*   Persistent tracking logs, cookies, or browser fingerprint data.
*   Telemetry or analytics data sent to external cloud platforms.

---

## 3. Where Data is Stored

*   **Stateless Local In-Memory Processing**: Email parameters and URLs are analyzed entirely in-memory on the local server. They are never written to a database or stored in files.
*   **Session Token Storage**: The JWT token issued upon login is cached strictly inside the client's `localStorage` as `mirage_token` to maintain session states across page reloads.
*   **Zero Persistent Logs**: Analysis results and simulation run histories exist only in the active React state and are cleared immediately upon browser tab closure or session logout.

---

## 4. Password Security

*   The demo password `Mirage@2026` is **never stored in plaintext** in the codebase.
*   Only the secure `bcrypt` hash (`$2b$12$xyU1pOt10rDl5a90mELdSOWruwrDo9F9UGjR1DgXhKl7EdPJejZFa`) is stored on the server to verify logins.
*   Passwords entered by the user are never printed in backend logs, console logs, or stored in browser storage.

---

## 5. Why the Project is Ethically Safe

1.  **Isolated Sandbox**: The application runs completely locally (port 8000 and port 5173). No outbound network requests are initiated.
2.  **Controlled Datasets**: All sample threats and links point to official reserved domains (e.g., `example.com`), preventing users from interacting with live malicious sites.
3.  **Defensive Orientation**: Focuses entirely on identifying deceptive indicators, teaching defensive posture without automating attacks.

---

## 6. Future Production Privacy Requirements

Should MIRAGE ever transition to a production enterprise deployment, the following privacy controls would be required:
*   **GDPR/CCPA Compliance**: Implementing data erasure (right to be forgotten) for logged user training metrics.
*   **Consent Framework**: Obtaining explicit user approval before scanning custom email parameters.
*   **Secure Storage**: Upgrading session storage from `localStorage` to encrypted, HTTP-only cookie parameters to block XSS access.
