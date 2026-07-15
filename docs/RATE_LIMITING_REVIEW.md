# Rate Limiting Review

This document describes the design, algorithm, and limits of the sliding window in-memory rate limiter implemented in the MIRAGE backend.

---

## 1. Architectural Motivation

To defend the application against automated brute-force attacks and denial-of-service (DoS) attempts, a rate-limiting system was implemented.
*   **In-Memory Design**: To keep MIRAGE zero-config and portable for academic evaluation, the rate limiter does not require external key-value databases like Redis or Memcached.
*   **Zero-Dependency**: The limiter is written in pure Python using the standard library (`time`, `typing`), avoiding dependency version conflicts during setup.

---

## 2. Sliding Window Algorithm

The rate limiter implements a **sliding window algorithm** within the `InMemoryRateLimiter` class located in `backend/app/utils/rate_limiter.py`.

### Logic Flow

1.  **Client Identification**: The limiter extracts the client IP address from the incoming FastAPI `Request` object via `request.client.host`.
2.  **History Lookup**: It retrieves a list of floating-point timestamps representing past requests made by that specific IP.
3.  **Window Cleanup**: It filters out all timestamps older than the sliding window limit (e.g., older than 60 seconds).
4.  **Threshold Check**:
    *   If the length of the filtered list is greater than or equal to `requests_limit`, it raises an `HTTP 429 Too Many Requests` exception.
    *   Otherwise, it appends the current timestamp (`time.time()`) to the list and allows the request to proceed.

```python
def check_limit(self, client_ip: str):
    now = time.time()
    if client_ip not in self.history:
        self.history[client_ip] = []
        
    # Keep only timestamps within the sliding window
    self.history[client_ip] = [
        t for t in self.history[client_ip] 
        if now - t < self.window_seconds
    ]
    
    if len(self.history[client_ip]) >= self.requests_limit:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Rate limit exceeded..."
        )
        
    self.history[client_ip].append(now)
```

---

## 3. Configured Limits

Three separate rate limiters are initialized to protect different sections of the API:

| Limiter Instance | Target Endpoints | Limit Threshold | Window | Security Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`login_limiter`** | `POST /auth/login` | **5 requests** | 60 seconds | Neutralizes automated brute-force password guessing tools against the demo credential. |
| **`analyzer_limiter`** | `POST /analyze-email`<br>`POST /analyze-url` | **15 requests** | 60 seconds | Prevents abuse of heuristic scan algorithms and shields backend parsing engines. |
| **`simulation_limiter`** | `POST /submit-simulation-response` | **15 requests** | 60 seconds | Blocks automated scripts from spamming test submissions. |

---

## 4. Response Format

When a client IP exceeds the defined threshold, the API responds with:
*   **HTTP Status**: `429 Too Many Requests`
*   **JSON Body**:
    ```json
    {
      "detail": "Rate limit exceeded for <resource_name>. Maximum <limit> requests allowed per <window> seconds. Please try again shortly."
    }
    ```
This clear, user-friendly error message is handled gracefully by the React frontend, informing the user of the rate limit block without crashing the interface.
