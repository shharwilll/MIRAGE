# MIRAGE Startup and Running Guide

This document outlines the step-by-step instructions to set up, run, and test **MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System** locally on your system.

---

## 1. Prerequisites

Before running the application, ensure you have the following installed on your machine:
*   **Python (v3.8 or higher)**: [Download Python](https://www.python.org/downloads/)
*   **Node.js (v18 or higher)**: [Download Node.js](https://nodejs.org/)

---

## 2. Startup Overview

MIRAGE runs on a local client-server architecture:
1.  **FastAPI Backend Server**: Processes risk scoring, text heuristic checks, auth verification, and serves static datasets. Runs on `http://127.0.0.1:8000`.
2.  **React + Vite Frontend Client**: Hosts the interactive dashboard, analyzers, and sandbox simulation workbench. Runs on `http://localhost:5173`.

Both components must be running simultaneously.

---

## 3. Step-by-Step Launch Procedure

### Step A: Booting the FastAPI Backend

1.  **Open a new terminal window** and navigate to the project's backend directory:
    ```bash
    cd backend
    ```

2.  **Set up a Python Virtual Environment** to isolate dependencies:
    ```bash
    python -m venv .venv
    ```

3.  **Activate the Virtual Environment**:
    *   **Windows PowerShell**:
        ```powershell
        .venv\Scripts\Activate.ps1
        ```
    *   **Windows CMD**:
        ```cmd
        .venv\Scripts\activate.bat
        ```
    *   **Linux/macOS**:
        ```bash
        source .venv/bin/activate
        ```

4.  **Install Required Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

5.  **Run the Uvicorn Server**:
    ```bash
    uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
    ```
    *   *Verification*: Open your browser and navigate to [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) to view the Swagger API interface.

---

### Step B: Booting the React Frontend

1.  **Open a second terminal window** (do not close the backend terminal) and navigate to the project's frontend directory:
    ```bash
    cd frontend
    ```

2.  **Install Frontend Packages**:
    ```bash
    npm install
    ```

3.  **Run the Vite Development Server**:
    ```bash
    npm run dev
    ```
    *   *Verification*: Open your web browser and navigate to [http://localhost:5173](http://localhost:5173).

---

## 4. Accessing the Application

When the React client loads, you will be presented with a secure console login prompt.

### Demo Access Credentials
Use these preconfigured student credentials to access the console:
*   **Email**: `sharwil@mirage.local`
*   **Password**: `Mirage@2026`

---

## 5. Additional Development Commands

### Running Backend Unit Tests
To run the 27 automated tests verifying scoring heuristic logic and security controllers, run this command in your **backend terminal** (with the virtual environment activated):
```bash
pytest tests/
```

### Compiling Frontend Production Bundle
To bundle the frontend application into optimized static assets (`/dist`), run this command in your **frontend terminal**:
```bash
npm run build
```

---

## 6. Project Component Documentation

For details on each framework, API endpoints, or visual Redesign guides, refer to:
*   Backend Documentation: [backend/README.md](file:///d:/Internship%20Project/mirage-cyber-awareness-system/backend/README.md)
*   Frontend Documentation: [frontend/README.md](file:///d:/Internship%20Project/mirage-cyber-awareness-system/frontend/README.md)
*   Full Tech Stack Document: [docs/TECH_STACK_AND_TOOLS_USED.md](file:///d:/Internship%20Project/mirage-cyber-awareness-system/docs/TECH_STACK_AND_TOOLS_USED.md)
