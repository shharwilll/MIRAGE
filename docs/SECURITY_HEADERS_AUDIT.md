# Security Headers Audit

This document reviews the HTTP security headers and client-side caching controls implemented in the MIRAGE FastAPI backend.

---

## 1. Security Headers Configuration

MIRAGE implements custom HTTP middleware in `backend/app/main.py` that intercepts all outgoing responses and appends defensive security headers to mitigate common web vulnerabilities.

```python
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    
    # Cache control overrides for auth routes...
    return response
```

### Audited Headers & Defensive Value

| HTTP Response Header | Configured Value | Security Purpose & Defense |
| :--- | :--- | :--- |
| **`X-Content-Type-Options`** | `nosniff` | Prevents the browser from MIME-sniffing responses. This forces browsers to adhere strictly to the declared content-type (e.g. `application/json`), neutralizing potential script injection attacks. |
| **`X-Frame-Options`** | `DENY` | Prevents the site from being rendered within an `<iframe`, `<frame>`, `<embed>`, or `<object>`. This eliminates Clickjacking vulnerabilities by ensuring attackers cannot overlay invisible login panels. |
| **`Referrer-Policy`** | `strict-origin-when-cross-origin` | Restricts referrer details sent during cross-origin navigations. It only transmits the origin (domain) instead of the full URL path, preventing the leakage of internal query parameters. |
| **`Permissions-Policy`** | `geolocation=(), microphone=(), camera=()` | Disables access to hardware and location features of the browser. Since MIRAGE is an academic cyber awareness system, it has no functional need for device cameras or geolocation, minimizing the attack surface. |

---

## 2. Authentication Cache Control Overrides

To prevent sensitive credentials and session metadata from being cached in shared local environments, the middleware dynamically overrides the `Cache-Control` header on all `/auth/*` paths.

### Middleware Implementation
```python
if request.url.path.startswith("/auth"):
    response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
```

### Security Impact
*   **Zero Local Persistence**: Forcing `no-store` and `no-cache` prevents web browsers, local proxies, and intermediate caches from writing authentication payloads to disk.
*   **Shared Machine Protection**: If an evaluator logs out, clicking the browser's "Back" button will not render the cached profile view, securing session privacy.
