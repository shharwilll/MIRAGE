# MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System

**MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*) is a defensive, educational cybersecurity platform designed to analyze digital trust risk and train users in threat identification through safe, sandboxed simulations.

This project is built for the Summer Internship Evaluation (Training + Mini Project).

## Why This Project Matters
Phishing is the primary initial access vector for cyber attacks, yet traditional training tools either rely on passive quizzes or active phishing tests that can frustrate users. **MIRAGE** bridges the gap by offering active, self-guided risk analysis tools and interactive educational simulations in a strictly defensive, safe environment. It aims to build digital trust awareness without simulating harmful infrastructure.

## Core Features
1. **Email Risk Analyzer**: A rule-based parser that scans email headers and bodies for common deception techniques, generating an explainable risk score.
2. **URL Trust Analyzer**: An interactive checker that highlights potential spoofing, typo-squatting, and deceptive link tactics.
3. **Controlled Simulation Lab**: Interactive mock scenarios where users analyze suspicious messages and learn from real-time feedback.
4. **Awareness Feedback Engine**: Provides micro-learning moments explaining the specific "why" behind risk ratings.
5. **Admin Dashboard**: Visualizes aggregated mock user simulation performance and threat trends.

## Ethical Use Statement
**MIRAGE is a defensive training tool only.**
* No real emails are sent or received.
* No credentials or passwords are collected.
* No real domains or systems are targeted.
* All data, URLs, and simulation assets are fictional, safe, and controlled.

## Tech Stack
* **Frontend**: React + Tailwind CSS (Vite-based)
* **Backend**: Python FastAPI
* **Data Store**: SQLite or local JSON
* **Scoring Engine**: Explainable rule-based heuristics

## Project Structure
```
mirage-cyber-awareness-system/
├── datasets/           # Sanitized project-specific CSV datasets
├── backend/            # FastAPI Backend
├── frontend/           # React + Tailwind Frontend
├── docs/               # Academic & Planning Documentation
├── screenshots/        # Project Execution Screenshots
└── project-ledger/     # Project logs and change history
```

## Project Status
* **Current Status**: `Hardened & Verified (Approved for Evaluation)`
* **Completed**: Core backend validation, visual Stitch redesign, JWT session authentication, sliding window rate limits, security headers middleware, and CSV dataset layer.


