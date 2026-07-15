# Dependency Security Check

This document provides a security review of the backend and frontend third-party dependencies used in the MIRAGE project.

---

## 1. Frontend Dependency Audit

### Vulnerability Scan Results
A package security audit was executed using `npm audit` on the `frontend` workspace root:
*   **Audit Status**: **Clean**
*   **Vulnerabilities Found**: **0 vulnerabilities** (zero info, low, moderate, high, or critical vulnerabilities found).

### Core Dependencies List
The frontend keeps a highly optimized dependency footprint to minimize build conflicts and reduce client-side library attack vectors:

| Package | Version | Tier | Purpose |
| :--- | :--- | :--- | :--- |
| **`react`** | `^19.2.7` | Core | UI runtime library. |
| **`react-dom`** | `^19.2.7` | Core | React browser rendering wrapper. |
| **`framer-motion`** | `^12.40.0` | UI Accent | Handles hardware-accelerated dashboard animations. |
| **`lucide-react`** | `^1.21.0` | UI Accent | Premium security-themed icon elements. |
| **`tailwindcss`** | `^4.3.1` | Styling | Utility-first styling engine. |
| **`vite`** | `^8.1.0` | Dev Tool | Local development server and production bundler. |
| **`oxlint`** | `^1.69.0` | QA Tool | High-performance linter for static security analysis. |

---

## 2. Backend Dependency Audit

### Core Installed Packages
The backend virtual environment (`.venv`) runs a minimal set of audited Python modules:

| Package | Version | Security & Functional Role |
| :--- | :--- | :--- |
| **`fastapi`** | `0.138.1` | Core API Framework. Handles typed endpoints and input validation. |
| **`pydantic`** | `2.13.4` | Data Parsing & Serialization. Filters response structures. |
| **`bcrypt`** | `5.0.0` | Standalone cryptographic library for safe demo password hashing. |
| **`python-jose`** | `3.5.0` | JSON Web Token (JWT) encoding, decoding, and signature validation. |
| **`uvicorn`** | `0.49.0` | ASGI Server. Serves the FastAPI application. |
| **`pytest`** | `9.1.1` | Testing framework. Verifies rate limits and authentication. |
| **`httpx`** | `0.28.1` | HTTP client for backend testing integrations. |

### Cryptographic Hardening Decisions (Bcrypt Compatibility Fix)
*   **Issue**: Under modern Python releases (Python 3.12+), importing or using cryptography wrappers via standard `passlib[bcrypt]` generates runtime deprecation warnings or import failures because `passlib` has not been updated to support modern python interfaces.
*   **Resolution**: To prevent runtime warnings, security checks in `backend/app/auth/security.py` bypass passlib's bcrypt wrapper and call the native `bcrypt` package directly:
    *   Password verification: `bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))`
    *   Salt & Hash generation: `bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())`
*   **Impact**: Zero warnings, robust cryptographic performance, and a completely green test suite.
