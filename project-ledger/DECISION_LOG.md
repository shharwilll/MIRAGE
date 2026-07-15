# Decision Log - MIRAGE

| Decision ID | Date/Time | Decision | Reason | Impact |
|:---|:---|:---|:---|:---|
| **DEC-001** | 2026-06-25 | Use the working name **MIRAGE** instead of a generic title. | Avoids generic names, sounding professional, structured, and tailored for internship evaluation. | Higher grading potential and clear identity. |
| **DEC-002** | 2026-06-25 | Strictly enforce safety and ethical boundaries. | A real phishing application presents legal and security risks, which are inappropriate for academic evaluation. | Zero credential harvesting, no real email sending, entirely local execution. |
| **DEC-003** | 2026-06-25 | Build simulation features purely inside the application client sandbox. | Keeps the environment self-contained and easy for evaluators to review without external accounts. | Safe client-side mock inbox; no external server setups required. |
| **DEC-004** | 2026-06-25 | Use dummy educational datasets rather than active threat indicators. | Prevents trigger of local AV software or inclusion of active malicious URLs. | Clean, safe, reproducible test runs. |
| **DEC-005** | 2026-06-25 | Use explainable rule-based heuristics rather than black-box machine learning models first. | Simplifies implementation, ensures immediate explainability of results, and reduces dependency sizes. | Deterministic scoring output explaining exactly which rules matched. |
