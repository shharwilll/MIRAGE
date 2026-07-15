# System Architecture - MIRAGE

MIRAGE is designed as a decoupled client-server web application. The frontend handles interactive visualizations and simulations, while the backend processes analysis logic through rule-based scoring engines.

## 1. Architectural Diagram (Mermaid)

```mermaid
graph TD
    %% Frontend Components
    subgraph Frontend [React SPA Client]
        UI[Main App Shell]
        EMA[Email Risk Analyzer Page]
        URLA[URL Trust Analyzer Page]
        SIM[Simulation Lab Sandbox]
        DASH[Admin Analytics Dashboard]
    end

    %% Backend Services
    subgraph Backend [Python FastAPI Server]
        API[FastAPI Controller]
        subgraph Engine [Detection & Logic Core]
            EMAIL_ENG[Email Scoring Engine]
            URL_ENG[URL Heuristic Engine]
            SIM_MGR[Simulation Manager]
        end
    end

    %% Data Layer
    subgraph Data [Data Layer]
        JSON_DB[(Local JSON / SQLite DB)]
        TEST_VEC[test-data/ static files]
    end

    %% Connections
    UI --> EMA & URLA & SIM & DASH
    EMA -->|POST /api/analyze/email| API
    URLA -->|POST /api/analyze/url| API
    SIM -->|GET/POST /api/simulations| API
    DASH -->|GET /api/dashboard/stats| API

    API --> EMAIL_ENG & URL_ENG & SIM_MGR
    SIM_MGR --> JSON_DB
    EMAIL_ENG & URL_ENG -.->|Read rules/data| TEST_VEC
```

---

## 2. Component Descriptions

### A. Frontend (React SPA)
* **Design**: Premium CSS with Tailwind, offering fully responsive pages.
* **State Management**: Local component state for analysis inputs, coupled with dynamic handlers for simulation logs.
* **Visuals**: Modern dashboards using clean charts to present simulated performance statistics.

### B. Backend API (FastAPI)
* **Framework**: High-performance FastAPI with automated Swagger/OpenAPI docs.
* **Validators**: Pydantic models verifying request bodies for email analysis and simulation submissions.

### C. Detection Engine
* **Heuristics Parser**: Examines syntax patterns, regex alignments, and subdomains.
* **Risk Score Compiler**: Aggregates weights from matched rules to categorize inputs as Safe, Suspicious, or High Risk.

### D. Simulation Engine
* Loads safe and mock phishing simulation campaigns from the JSON configurations.
* Evaluates user decisions (e.g., whether the user reported or fell for a simulated scam) and stores logs.

### E. Awareness Feedback Engine
* Maps matched rules to specific educational text, providing immediate, context-rich feedback to the user interface.

### F. Dashboard Analytics
* Queries simulation attempts database and computes aggregation trends: scenario completion rates, average risk detection accuracy, and training progression.

### G. Dummy Data Layer
* SQLite database or local JSON store holding configurations. No real connection to active email accounts is made.
