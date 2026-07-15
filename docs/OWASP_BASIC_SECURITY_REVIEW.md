# OWASP Top 10 Security Review

This document provides a security review of the MIRAGE system aligned against the categories of the **OWASP Top 10 (2021)**.

---

## OWASP Top 10 Alignment Matrix

| Category | Status | Implementation details & Controls |
| :--- | :--- | :--- |
| **A01:2021 - Broken Access Control** | **Passed** | Authorized endpoints (e.g. `GET /auth/me`) require valid session JWT tokens. Token signature is verified on every request using a secure secret key; invalid or missing tokens are rejected with `401 Unauthorized`. |
| **A02:2021 - Cryptographic Failures** | **Passed** | The demo user password (`Mirage@2026`) is never stored in plaintext. It is hashed using **bcrypt** with a work factor of 12. JWT session tokens are signed using the robust HMAC-SHA256 (`HS256`) algorithm. |
| **A03:2021 - Injection** | **Not Applicable / Protected** | MIRAGE does not connect to a database or execute raw SQL commands, eliminating SQL Injection. Inputs are parsed by FastAPI into typed Pydantic models. Command execution is not used, preventing Command Injection. |
| **A04:2021 - Insecure Design** | **Passed** | The system enforces strict boundaries: it is designed as a local educational sandbox. No real emails are sent, no raw credentials are ever stored, and no malicious payloads are generated. |
| **A05:2021 - Security Misconfiguration** | **Passed** | Application features use safe configurations. Production-ready security headers (`X-Frame-Options`, `X-Content-Type-Options`) are explicitly injected via middleware. CORS is set for local dev workspace integration. |
| **A06:2021 - Vulnerable & Outdated Components** | **Passed** | Dependencies listed in `requirements.txt` and `package.json` are pinned. A direct implementation of `bcrypt` is used to prevent compatibility warnings on Python 3.12+. |
| **A07:2021 - Identification & Authentication Failures** | **Passed** | Rate limiting is implemented on the `/auth/login` endpoint (5 attempts/minute) to block automated brute-force attacks. Tokens feature a 120-minute expiration deadline. |
| **A08:2021 - Software & Data Integrity Failures** | **Not Applicable** | The application does not accept, evaluate, or deserialize untrusted serialized object streams (e.g. Pickle, YAML loaders). |
| **A09:2021 - Security Logging & Monitoring Failures** | **Passed** | Application server logs track rate limit events and authorization failures on standard output without leaking sensitive JWT values or password characters. |
| **A10:2021 - Server-Side Request Forgery (SSRF)** | **Passed / Protected** | The URL analyzer evaluates target URLs heuristically using string parsing and domain matching rules. It does NOT make HTTP requests to the target domain, eliminating SSRF vectors. |

---

## Mitigation Summary

By integrating **JWT signature verification**, **bcrypt password hashing**, **IP-based in-memory rate limiting**, and **defensive security headers**, MIRAGE mitigates the primary web security risks relevant to its architecture. The system architecture avoids databases and external API requests, simplifying the attack surface.
