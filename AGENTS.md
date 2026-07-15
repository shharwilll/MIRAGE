# AGENTS.md - MIRAGE Developer Guidelines

## 1. Project Information
* **Project Name**: MIRAGE
* **Full Title**: MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System
* **Meaning of MIRAGE**: Mocked Interaction Risk Analysis and Guided Education
* **Context**: Training + Mini Project Summer Internship Evaluation

## 2. Project Purpose
The purpose of MIRAGE is to provide a high-quality, original, ethical, and well-documented platform that teaches users how to recognize cyber threats. It focuses on a defensive, rule-based approach rather than being a generic automated phishing detector or active attacker tool.

## 3. Ethical Boundaries (Hard Safety Rules)
All development on this project must strictly comply with the following ethical boundaries:
* **No Real Phishing**: Do not build a real phishing tool.
* **No Active Sending**: Do not send real emails or text messages.
* **No Credential Harvesting**: Do not collect user credentials or passwords.
* **No Fake Login Pages**: Do not create fake login pages that collect active passwords.
* **No Attack Automation**: Do not automate attacks.
* **No Active Targets**: Do not target real users or real organizations.
* **Fictional Data Only**: Use only dummy emails, dummy URLs, and controlled educational simulations.
* **Defensive Focus**: The project must be defensive, ethical, and awareness-focused.

## 4. Required Modules
1. **Email Risk Analyzer**: Parses email subject, header, and body text for indicators of compromise (red flags) and assigns a rule-based risk score.
2. **URL Trust Analyzer**: Assesses links for visual spoofing, suspicious domain patterns, and potential phishing cues.
3. **Controlled Simulation Lab**: Provides safe, simulated scenarios for educational exercises.
4. **Awareness Feedback Engine**: Explains why an email/URL was marked safe or risky, reinforcing training.
5. **Admin Dashboard**: Aggregates mock risk analysis statistics and user simulation performance metrics.
6. **Testing and Documentation**: High coverage validation with full report artifacts.

## 5. Technology Stack
* **Frontend**: React + Tailwind CSS
* **Backend**: Python FastAPI
* **Storage**: SQLite or local JSON
* **Dataset**: Dummy educational email and URL samples only

## 6. Project Ledger Requirements
Every major decision, change, or prompt iteration must be documented in the corresponding files under `project-ledger/`:
* `PROJECT_LOG.md`: Daily project updates and overall progress.
* `DECISION_LOG.md`: Key structural, technical, or design selections with justification and impact.
* `CHANGE_LOG.md`: Explicit change records (file, reason, impact).
* `PROMPT_LOG.md`: Iteration log of LLM prompts.

## 7. Quality Standards & Code Style
* **Aesthetics**: Follow the modern, premium aesthetic guidelines. Use dark mode, curated HSL tailored colors, clean cards, and smooth transitions.
* **Explainability**: Code and algorithms must prioritize explainability. Rule-based scores must output detailed explanations of which rules matched.
* **Maintainability**: Maintain complete comments and docstrings. Do not write short or incomplete implementations.
* **Testability**: Provide unit tests for backend analytical engines and mock simulation APIs.
