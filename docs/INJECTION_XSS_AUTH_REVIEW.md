# Injection, XSS, and Session Security Review

This document details the architectural defenses in MIRAGE against Injection attacks (such as SQL Injection), Cross-Site Scripting (XSS), and outlines session management controls.

---

## 1. Injection Vulnerabilities Defense

### SQL Injection (SQLi)
*   **Defense**: MIRAGE does not employ a relational database or compile dynamic SQL queries. Scenario data and user profiles are stored in memory or read from static objects.
*   **Result**: SQL Injection vectors are completely absent from the codebase.

### Command Injection
*   **Defense**: The backend logic evaluates strings locally via Python functions. No subprocesses or OS system shell wrappers are spawned with user input, rendering command injection impossible.

### Input Sanitization
*   **Defense**: Pydantic models automatically validate the datatype, length, and presence of fields, preventing buffer overflow attempts or invalid type injections at the API gateway level.

---

## 2. Cross-Site Scripting (XSS) Defense

Cross-Site Scripting is mitigated primarily through the React frontend architecture.

### Automatic React Escaping
*   React's JSX compiler automatically escapes all variables rendered inside curly braces `{...}` before inserting them into the DOM. For example, rendering email subject or body text inputs converts special characters like `<`, `>`, `&`, and `"` to safe HTML entities.

### Audit of Dangerous Functions
*   **Code Search**: A thorough audit was performed across all frontend components (`frontend/src/**/*`) looking for React's escape-bypass attribute `dangerouslySetInnerHTML`.
*   **Findings**: The property is not used anywhere in the frontend codebase. All string components render inside standard JSX tags, guaranteeing that browser-side scripts inside email inputs or URL fields are never executed.

---

## 3. Session Security & Authorization Controls

MIRAGE relies on stateless JSON Web Tokens (JWT) to establish authorization boundaries.

### Session Flow

```mermaid
sequenceDiagram
    participant User as React Frontend
    participant Server as FastAPI Backend
    
    User->>Server: POST /auth/login {email, password}
    alt Credentials Valid
        Server->>User: 200 OK {access_token, token_type: "bearer"}
    else Credentials Invalid
        Server->>User: 401 Unauthorized
    end
    
    Note over User: Token stored in localStorage
    
    User->>Server: GET /auth/me [Authorization: Bearer <token>]
    alt Signature & Expiry Valid
        Server->>User: 200 OK {user_profile}
    else Token Expired or Tampered
        Server->>User: 401 Unauthorized
    end
```

### JWT Validation Architecture
1.  **Generation**: The token is signed using HMAC-SHA256 (`HS256`) with the key loaded from `MIRAGE_SECRET_KEY`.
2.  **Expiration**: Issued tokens are configured with an expiration window of **120 minutes** (2 hours). The backend rejects any request where the `exp` claim has passed.
3.  **Extraction**: The backend router uses `OAuth2PasswordBearer` to extract the bearer token from the HTTP headers, ensuring standardized header formats.
4.  **Verification**: The payload subject (`sub`) is checked against the demo user email `sharwil@mirage.local`. If a token is altered, the HMAC check fails, and access is denied.
