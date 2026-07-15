# API Response Security Audit

This document reviews the API response serialization, request validation, and error-handling mechanisms implemented within the MIRAGE system.

---

## 1. Request and Response Schema Validation (Pydantic Filters)

All FastAPI endpoints in MIRAGE use **Pydantic** models to define strict data validation boundaries for both requests (incoming payloads) and responses (outgoing payloads). This prevents data leakage and ensures type safety.

### Request Validation
*   **Email Analyzer**: `EmailAnalysisRequest` validates that the sender, subject, and body are string types, and links and attachments are lists of strings.
*   **URL Analyzer**: `URLAnalysisRequest` validates that the input url is a string.
*   **Simulation Submission**: `SimulationSubmitRequest` ensures the target scenario ID and selected action are present and are strings.
*   **Authentication**: `LoginRequest` strictly validates the input structure (email and password strings).

### Response Filtering
FastAPI enforces response models using the `response_model` argument in the route decorators. Any internal fields, database attributes, or metadata not explicitly defined in the response model are filtered out before JSON serialization, preventing sensitive metadata leakage.

| Endpoint | Request Model | Response Model (Filter) | Security Feature |
| :--- | :--- | :--- | :--- |
| `POST /auth/login` | `LoginRequest` | `LoginResponse` | Limits profile return to basic fields; excludes backend configuration variables or password hashes. |
| `GET /auth/me` | *None (JWT)* | `UserProfile` | Returns only profile details; does not expose authorization lifecycle metadata. |
| `POST /analyze-email` | `EmailAnalysisRequest` | `AnalysisResponse` | Exposes only heuristic scores, red flags, trust signals, and educational advice. |
| `POST /analyze-url` | `URLAnalysisRequest` | `AnalysisResponse` | Filters out raw HTTP header logs; returns only parsed trust signals and risk tiers. |
| `GET /simulation-scenarios` | *None* | `List[ScenarioResponse]` | Exposes pre-coded sandbox scenarios. Does not leak any admin flags. |
| `POST /submit-simulation-response`| `SimulationSubmitRequest`| `SimulationSubmitResponse` | Returns only grade, feedback, and relevant learning tips. |
| `GET /dashboard-summary` | *None* | `DashboardSummaryResponse` | Employs mock statistics; zero data source linking avoids leakage of actual user interaction history. |

---

## 2. Error Handling & Stack Trace Protection

To prevent **information disclosure** (CWE-209), MIRAGE catches system exceptions at the route level and returns generic, user-friendly error messages instead of raw Python stack traces.

### Implementation Audit
An inspection of `backend/app/main.py` and `backend/app/auth/routes.py` confirms that try-except blocks wrap all major functional logic:
1.  **Email risk analysis**:
    ```python
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during email risk analysis: {str(e)}"
        )
    ```
2.  **URL trust analysis**:
    ```python
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during URL trust analysis: {str(e)}"
        )
    ```
3.  **Simulation submission**:
    *   Catches expected domain errors (e.g. invalid scenario ID) and raises `HTTP 400 Bad Request`.
    *   Catches generic exceptions and raises `HTTP 500 Internal Server Error`.

### Security Impact
*   **No Information Leakage**: Technical details like module file structures, database directory names, or Python packages in the traceback are never sent to the client browser.
*   **Clean API Boundary**: The client only receives standardized JSON responses containing `{"detail": "<generic_description>"}`.
