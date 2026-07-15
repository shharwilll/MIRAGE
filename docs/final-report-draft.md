# MIRAGE: Final Evaluation Report Draft

## MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System

**Author**: Student Intern  
**Internship Period**: Summer 2026  
**Project Category**: Cybersecurity Education & Defensive Tools

---

### Abstract
Social engineering represents a primary threat to digital safety. This report details the design and implementation of **MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*), an ethical cybersecurity platform. MIRAGE includes rule-based risk scoring engines for suspicious email content and URLs, accompanied by an interactive simulation workspace. The system provides real-time, explainable feedback on detected threat signals to improve user training without using live email systems or gathering credentials.

---

### 1. Introduction
Modern technical safeguards do not fully protect against phishing. Human risk remains high. MIRAGE is an educational framework designed to help users identify digital risks using a safe analyzer sandbox.

### 2. Project Scope & Ethical Boundaries
The application is strictly defensive. It runs locally and relies on dummy datasets to simulate threats.

* **Simulation Limits**: No real emails are sent, and no user passwords or credentials are collected.
* **Architecture**: Vite-based React SPA for the frontend, FastAPI for the backend, and local configuration files for state persistence.

### 3. Core Analytical Mechanisms

#### 3.1 Email Risk Heuristics
A scoring model checks subject lines, sender details, and message bodies against rules:
\[ R_{\text{email}} = \min\left(100, \sum w_i \cdot I_i\right) \]
Where \(w_i\) represents the weight of trigger rule \(i\) and \(I_i\) is an indicator variable (1 if triggered, 0 otherwise).

#### 3.2 URL Threat Indicators
Checks link formatting (punycode spoofing, deep subdomains, hyphens, and IP address mappings).

---

### 4. Conclusion & Learning Review
* **Development Skills**: Gained hands-on experience in full-stack Python/React development and REST API designs.
* **Cybersecurity Knowledge**: Acquired deep familiarity with social engineering patterns and security heuristics.
