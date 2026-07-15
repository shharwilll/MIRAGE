# MIRAGE Backend Services

This directory contains the Python FastAPI backend implementation for **MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System**.

---

## 1. Installation & Environment Setup

Ensure you have Python 3.8+ installed.

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```
2. **Create a virtual environment**:
   ```bash
   python -m venv .venv
   ```
3. **Activate the virtual environment**:
   * **Windows PowerShell**:
     ```powershell
     .venv\Scripts\Activate.ps1
     ```
   * **Windows CMD**:
     ```cmd
     .venv\Scripts\activate.bat
     ```
   * **Linux/macOS**:
     ```bash
     source .venv/bin/activate
     ```
4. **Install required dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

---

## 2. Running the FastAPI Server

To launch the backend server locally with hot-reloading:
```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

* **Interactive API Documentation (Swagger)**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
* **Alternative API Documentation (ReDoc)**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## 3. Running Automated Test Cases

To verify that the scoring engines, validation rules, and API endpoints are correct:
```bash
pytest tests/
```

---

## 4. API Endpoints Reference

### 1. `GET /`
* **Description**: Returns project metadata and ethical-use warning statement.
* **Response**:
  ```json
  {
    "project_name": "MIRAGE",
    "version": "1.0.0",
    "status": "Operational",
    "ethical_use_statement": "MIRAGE is a defensive training tool only..."
  }
  ```

### 2. `POST /analyze-email`
* **Description**: Scans email texts, headers, and metadata to generate risk scores.
* **Request Body**:
  ```json
  {
    "sender": "rewards@scholarship-awards-dept-verification.example.com",
    "subject": "URGENT: Complete Your Scholarship Registration Immediately!",
    "body": "Congratulations! Click here to claim your scholarship funds immediately.",
    "links": ["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
    "attachments": []
  }
  ```
* **Response**:
  ```json
  {
    "risk_score": 95,
    "risk_level": "Critical",
    "red_flags": [
      "Generic Salutation: Uses generic greetings...",
      "Urgent Language: Subject or body conveys pressure...",
      "Financial Baiting: Promotes unexpected monetary gains..."
    ],
    "trust_signals": [],
    "explanation": "This email has been marked as CRITICAL (95/100)...",
    "recommended_action": "DO NOT click any links, open attachments, or reply..."
  }
  ```

### 3. `POST /analyze-url`
* **Description**: Validates URL formats and scans domains for homograph and subdomain spoofing.
* **Request Body**:
  ```json
  {
    "url": "http://paypаl.example.com/login"
  }
  ```
* **Response**:
  ```json
  {
    "risk_score": 80,
    "risk_level": "Critical",
    "red_flags": [
      "Insecure Protocol: URL uses unencrypted HTTP...",
      "IDN Homograph Spoof: Domain uses non-ASCII characters...",
      "Sensitive Keywords: URL contains deceptive login/banking keywords..."
    ],
    "trust_signals": [],
    "explanation": "This URL is classified as CRITICAL (80/100)...",
    "recommended_action": "DO NOT visit this link or input any information..."
  }
  ```

### 4. `GET /simulation-scenarios`
* **Description**: Fetches the list of 5 interactive training inbox scenarios.
* **Response**: A JSON array containing scenario structures (see model schemas).

### 5. `POST /submit-simulation-response`
* **Description**: Grades user decision in simulation labs.
* **Request Body**:
  ```json
  {
    "scenario_id": "sim_scholarship",
    "selected_action": "Report as Phishing"
  }
  ```
* **Response**:
  ```json
  {
    "score": 100,
    "feedback": "CORRECT DECISION! Excellent analysis...",
    "red_flags_missed": [],
    "correct_action": "Report as Phishing",
    "learning_tip": "Always verify unexpected scholarship offers..."
  }
  ```

### 6. `GET /dashboard-summary`
* **Description**: Returns mock statistics displaying aggregated performance metrics.
* **Response**: A JSON object containing dashboard counts, average scores, and common red flags.

### 7. `POST /auth/login`
* **Description**: Authenticates the demo student and issues a JWT token.
* **Request Body**:
  ```json
  {
    "email": "sharwil@mirage.local",
    "password": "Mirage@2026"
  }
  ```
* **Response**:
  ```json
  {
    "access_token": "eyJhbG...",
    "token_type": "bearer",
    "user": {
      "name": "Sharwil Bhujbal",
      "email": "sharwil@mirage.local",
      "academic_detail": "Third Year Student, School of Computing",
      "institution": "MIT ADT University"
    }
  }
  ```

### 8. `GET /auth/me`
* **Description**: Validates the Bearer token and returns the current user profile.
* **Headers**: `Authorization: Bearer <token>`
* **Response**: User profile JSON matching the user block from login response.

### 9. `POST /auth/logout`
* **Description**: Standard logout operation endpoint.
