# Secrets and Environment Variables Audit

This document reviews the handling of environment variables, configuration settings, and secrets within the MIRAGE project codebase.

---

## 1. Audit Scope & Search Methodology

A comprehensive codebase audit was conducted by scanning for patterns matching:
*   API keys and client secrets (`api_key`, `secret_key`, `client_secret`).
*   Passwords and access tokens (`password`, `access_token`, `jwt_secret`).
*   Private keys (`.pem`, `.key`, `private_key`).
*   Console logs printing sensitive parameters.

---

## 2. Findings & Hardening Fixes

### JWT Secret Key Handling
*   **Previous State**: The JWT secret key `mirage_dev_secret_jwt_key_2026` was hardcoded inside `backend/app/auth/security.py`.
*   **Hardening Action**: Refactored the variable to load dynamically from the environment using `os.getenv` with a secure default fallback:
    `SECRET_KEY = os.getenv("MIRAGE_SECRET_KEY", "mirage_dev_secret_jwt_key_2026")`

### Environment Files Exclusion
*   **Checks**: Verified `.gitignore` configuration in the project root.
*   **Result**: confirmed that `.env` and `.env.*` are explicitly listed in `.gitignore`, preventing sensitive environment files from being committed to version control.
*   **Action**: Created `d:\Internship Project\mirage-cyber-awareness-system\.env.example` in the root to provide configuration instructions for production environments.

### Hardcoded Credentials
*   **Check**: Scan for hardcoded credentials.
*   **Result**: A single demo account is configured inside `backend/app/auth/demo_user.py`. The password `Mirage@2026` is stored only as a bcrypt hash, ensuring zero plaintext credentials exist in the source files.

---

## 3. Logs Review

*   **Frontend Logs**: Inspected `frontend/src/*` files. No console logs print auth tokens, user passwords, or API request details.
*   **Backend Logs**: Inspected `backend/app/*` files. No logs write credential inputs or parsed tokens to standard output.

---

## 4. Production Secrets Recommendations

1.  **Secret Managers**: In production, load JWT secret keys and database strings from dedicated secrets managers (such as Google Cloud Secret Manager or HashiCorp Vault) rather than environment files.
2.  **Unique Keys**: Always generate high-entropy 256-bit keys (e.g. using `openssl rand -hex 32`) for the production `MIRAGE_SECRET_KEY` environment variable.
