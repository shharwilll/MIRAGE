# MIRAGE Project Explanation for Viva / Evaluation

This document serves as an exhaustive reference guide to prepare for the project viva-voce and evaluation. It explains the design choices, architectural pipelines, security aspects, and ethical considerations of **MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*).

---

## 1. What is MIRAGE?

MIRAGE is a defensive, rule-based cybersecurity awareness and training platform built to educate users about email phishing and URL spoofing. Designed as a secure, sandboxed single-page application, it evaluates inputs against explicit heuristics to expose risk indicators rather than hiding results behind a black-box scoring model. The system features an interactive threat analyzer workspace, an immersive mock-inbox simulation environment, and an admin dashboard displaying training metrics. By focusing on explainability, the platform teaches users how to recognize warning signs like IDN homograph attacks, urgency language, and domain mismatching. All analysis and training scenarios run strictly locally using controlled dummy datasets, ensuring complete safety and isolation.

---

## 2. Why did I choose this topic?

*   **Phishing Dominance**: Social engineering—primarily phishing—remains the leading vector for initial access in corporate breaches, representing a massive vulnerability that technical firewalls alone cannot solve.
*   **User Training Gap**: Standard organizational security training is often passive (reading slides) or punitive (sending fake phishing emails and logging failures without explaining *why* a message was unsafe).
*   **Need for Explainability**: Everyday users need a tool that doesn't just say "this is spam," but breaks down the specific visual markers (e.g. mismatched reply-to headers or insecure protocols) so they can build digital trust skills.
*   **URL Complexity**: With the rise of IDN homograph character spoofs and layered subdomains, users must be trained to read URL structures critically.

---

## 3. What problem does MIRAGE solve?

MIRAGE addresses the **cybersecurity awareness gap** and the **black-box detection problem**:
1.  **Passive Learning vs. Interactive Feedback**: Instead of simple slide decks, MIRAGE provides a hands-on sandbox where users can test emails or URLs in real time and play through mock scenarios with immediate, guided debriefs.
2.  **Opacity of Traditional Security Scanners**: Commercial filters analyze emails silently. MIRAGE exposes the parsing pipeline, showing which exact rules (e.g., urgency language detection, long sender domains) were triggered, reinforcing learning through transparent feedback.

---

## 4. What are the main modules?

1.  **Secure Login**: A gatekeeper dashboard login page that uses secure local JWT sessions and bcrypt password checks, designed to look authentic yet clearly labeled as educational.
2.  **Email Risk Analyzer**: A split-screen workbench where users submit email parameters and receive a detailed, itemized report showing a risk score, severity badges, matched red flags, and trust signals.
3.  **URL Trust Analyzer**: An input scanner that deconstructs link addresses, checking HTTPS status, character spoofs, and sensitive keyword structures.
4.  **Controlled Simulation Lab**: An interactive webmail client displaying 5 safe inbox scenarios where users choose a defensive response and receive immediate grading and learning takeaways.
5.  **Awareness Dashboard**: An administrative panel summarizing mock training run metrics, average accuracy ratings, and common red flag rankings represented by neon SVG bar charts.
6.  **Methodology / About**: A reference whitepaper page explaining the underlying mathematical scoring formula, visual design principles, and technical architectures.

---

## 5. How does the Email Risk Analyzer work?

The Email Analyzer executes a series of deterministic rule checks on the incoming payload:
*   **Sender Domain Audit**: Compares the sender's domain against common free-mail providers or long, suspicious domains.
*   **Reply-To Mismatch**: Flags instances where the `reply_to` header domain does not match the sender's claimed domain.
*   **Urgency Detection**: Uses regular expressions to match high-pressure keywords (e.g., *immediately*, *within 2 hours*, *action required*).
*   **Threat/Coercion Language**: Scans for threat keywords (e.g., *lockout*, *suspended*, *unauthorized activity*).
*   **Financial Baiting**: Detects monetary prompts (e.g., *claim*, *winner*, *transfer funds*).
*   **Generic Greeting**: Flags unpersonalized greetings (e.g., *Dear Customer*, *Dear User*).
*   **Links & Attachment Check**: Audits the presence of insecure HTTP linkages or suspicious file types (e.g., `.exe`, `.zip`).
*   **Scoring**: Sums the weights of matching rules, subtracts trust signals (like sender domains ending in `.edu` or `.gov`), and caps the result from `0` (Safe) to `100` (Critical).

---

## 6. How does the URL Trust Analyzer work?

The URL Analyzer splits the target address into protocol, domain, subdomains, path, and port, then performs these scans:
*   **Protocol Check**: Flags insecure `http://` linkages with high risk points.
*   **IDN Homograph Spoof Check**: Audits the domain name for non-ASCII Unicode characters (e.g., using a Cyrillic 'a' to mimic `paypal.com`), converting the string to Punycode to expose character spoofing.
*   **Subdomain Layering**: Counts subdomain divisions. Real brands rarely exceed 3 subdomains; excessive layers (e.g. `login.bank.com-verify.example.com`) are flagged as highly suspicious.
*   **Sensitive Keywords**: Searches the domain path for deceptive phishing terms (e.g. `secure`, `banking`, `update-login`).
*   **Hyphens/Numbers count**: Flags domains containing excessive dashes or numbers, which are commonly used by attackers to mimic official brand names.

---

## 7. How does the Simulation Lab work?

*   **Mock Webmail View**: Emulates a standard corporate webmail workspace.
*   **Decision Terminals**: Users review a mock scenario (such as a fake postal tracking charge or recruitment offering) and select from 5 actions:
    *   *Click the link*
    *   *Reply to sender*
    *   *Download attachment*
    *   *Report as suspicious* (The correct defensive choice)
    *   *Ignore and verify independently*
*   **Interactive Grader**: Posting the choice to the backend API evaluates the decision. Selecting "Report as suspicious" yields a score of 100 with positive reinforcement. Selecting unsafe actions yields a score of 0 and shows the user a checklist of warning signs they missed, plus a core cybersecurity learning tip.

---

## 8. How does the Authentication system work?

*   **Stateless JWT Sessions**: When the user enters the demo credentials (`sharwil@mirage.local` / `Mirage@2026`), the backend validates the email and password, generating an encrypted JSON Web Token (JWT) signed with a secret key.
*   **Bcrypt Hashing**: To prevent plaintext password leakage, only a secure bcrypt hash of `Mirage@2026` is stored on the server. Login verification uses `bcrypt.checkpw()` to validate the entry.
*   **Session Storage**: The frontend stores the token in `localStorage`, automatically injecting it into the `Authorization: Bearer <token>` header of API requests.
*   **Protected Wrapper**: The frontend React app is wrapped in `ProtectedRoute`. If the token is missing, the dashboard is blocked, and the user is redirected to the login portal. Logout requests hit the `/auth/logout` endpoint, and the client clears the cache to end the session.

---

## 9. Why did I use rule-based detection instead of machine learning?

1.  **Explainability**: Machine learning models (like neural networks) act as black boxes—they output a probability score (e.g., 0.98 spam) but cannot explain *why*. Rule-based heuristics tell the student exactly which indicators (e.g., Punycode conversion or generic greetings) triggered the rating.
2.  **Determinism**: Rules return identical results for identical inputs, which is crucial for training and testability.
3.  **Resource Efficiency**: Runs instantly in a lightweight container without loading heavy model weights (like PyTorch or TensorFlow), making it ideal for a local sandbox environment.
4.  **Academic Transparency**: Demonstrates the student's direct understanding of phishing visual signals and system design, which is easier to defend in a viva.

---

## 10. What makes this project ethical?

*   **No SMTP bindings**: MIRAGE does not connect to any mail server; no emails can be sent or received.
*   **No Credential Harvesting**: The login form is for access control to the project dashboard. No simulation asks for, logs, or stores real-world passwords.
*   **Ethical Warnings**: The login page and overview page contain explicit notices identifying the project as a controlled educational system.
*   **Safe Domain Resolving**: All sample domains in the dataset point to reserved domains (like `example.com`), preventing users from interacting with active phishing sites.

---

## 11. What technologies did I use and why?

*   **Frontend**: React (component modularity), Vite (build speed), Tailwind CSS (styling parity), Framer Motion (visual animations), and custom SVGs (dependency-free charting).
*   **Backend**: Python (string processing libraries), FastAPI (high speed and OpenAPI docs), Uvicorn (concurrency server), and Pydantic (data parsing).
*   **Authentication**: JSON Web Tokens (session state), `python-jose` (signature signing), and `bcrypt` (password safety).
*   **Testing**: Pytest (clean assertion scripts) and TestClient (API route coverage).

---

## 12. What testing did I perform?

1.  **Automated Unit Testing**: Wrote 22 test cases using pytest validating scoring thresholds, regex matches, homograph conversions, and JWT route protections (successful logins, invalid tokens, and logouts).
2.  **Vite Build Verification**: Compiled the production bundle (`npm run build`) to ensure syntax stability and asset resolving.
3.  **Manual Verification**: Executed mock login forms, wrong password triggers, page navigation blocks, email scans, URL inputs, and simulation runs to confirm end-to-end functionality.

---

## 13. What challenges did I face?

*   **Ethical Safeguards**: Designing a phishing simulation without creating a tool that could be weaponized. Resolved by completely isolating the environment and utilizing mock datasets.
*   **Explainability Design**: Translating complex regex indicators into clear, student-friendly feedback blocks. Solved by separating analysis responses into explicit red flags and trust signals list.
*   **Visual Style Alignment**: Achieving visual parity with the Google Stitch style sheet. Resolved by configuring custom color tokens and utilizing Framer Motion for premium console layouts.
*   **Python 3.12 Compatibility**: Standard FastAPI auth tutorials recommend `passlib[bcrypt]`, which has legacy bugs on Python 3.12. Solved by bypassing passlib and implementing direct `bcrypt` cryptographic checks.

---

## 14. What are the limitations?

*   **Static Rule Registries**: The heuristic engine checks only predefined rules. It will not detect zero-day phishing patterns that do not match these criteria.
*   **Controlled Dataset**: Uses a preloaded educational dataset rather than scanning active internet feeds.
*   **Local Session Scope**: Authentication is configured for local evaluation sessions, using a static demo profile.
*   **No SMTP Integration**: Cannot send alert messages to actual mail servers (a deliberate safety restraint).

---

## 15. What is the future scope?

1.  **Browser Extension**: Port the URL Analyzer logic into a Chrome extension to check active page domains in real time.
2.  **Local Machine Learning Classifiers**: Integrate a lightweight, local ONNX model (e.g. DistilBERT) to analyze email text context alongside rule checklists.
3.  **Real-Time scans**: Package the Email Analyzer as an Outlook/Gmail add-on for passive defensive scanning.
4.  **Multi-user admin dashboard**: Expand metrics tracking to display actual classroom/enterprise compliance statistics.

---

## 16. Short 60-second explanation (Spoken Pitch)

"Good morning, respected evaluators. My project is called **MIRAGE**, which stands for *Mocked Interaction Risk Analysis and Guided Education*. It is a controlled phishing simulation and digital trust analysis system designed as a defensive educational platform. 

Standard security tools act as black boxes, telling users what is spam without explaining why. MIRAGE solves this by using an explainable rule-based parsing engine. When a user scans a suspicious email or URL, the system breaks down the specific indicators of compromise—such as homograph character spoofs, urgency language, or subdomain layering—explaining the threat vectors in plain language. 

It also includes an interactive mock-inbox simulation lab to train users on safe decision-making. The backend is built using Python FastAPI with JWT session security, and the frontend is a highly responsive dashboard styled with React and Tailwind CSS. All datasets are strictly educational and isolated, ensuring complete ethical safety."

---

## 17. Possible evaluator questions and answers

### Q1: Why did you name the project MIRAGE?
**A**: MIRAGE stands for *Mocked Interaction Risk Analysis and Guided Education*. The name reflects the project's purpose: creating a "mocked" (simulated) environment where risk is analyzed, and the user is guided with educational feedback.

### Q2: What is a homograph attack, and how does your URL Analyzer catch it?
**A**: A homograph attack is a visual spoofing technique where an attacker registers a domain using non-ASCII characters (e.g. Cyrillic or Greek) that look identical to Latin characters (e.g. using Cyrillic 'а' in `paypal.com`). My URL Analyzer catches this by parsing the domain and checking if it contains non-ASCII characters. If found, it converts the domain to Punycode (e.g. `xn--paypl-eze.com`), exposing the character mismatch and triggering a red flag.

### Q3: Why didn't you use a database like SQLite or PostgreSQL for authentication?
**A**: Because this is a controlled academic mini-project designed for local evaluation. Storing user profiles in-memory or in local config files simplifies deployment, ensuring that the evaluator can boot up the project instantly on any machine without performing database migrations or server setup.

### Q4: How is your session authentication secured?
**A**: It uses stateless JSON Web Tokens (JWT) signed with a secure secret key on the server. The password is never stored in plaintext; only its bcrypt hash is saved. During login, the entry is verified using the bcrypt key derivation function. Once validated, a token is issued with a 2-hour expiration window.

### Q5: Is it possible for a user to access the dashboard by entering a direct URL without logging in?
**A**: No. The frontend uses a custom `ProtectedRoute` wrapper component. It checks the React Auth state and `localStorage` cache for a valid session token on mount. If no token exists, it intercepts the navigation and renders the `SecureLogin` component, protecting all dashboard analysis views.

### Q6: What is the purpose of the `/auth/me` endpoint?
**A**: It is used to fetch the profile details of the currently logged-in user. When the frontend mounts the application, it sends the cached token to `/auth/me` in the authorization header. The server decodes the token, validates that the signature is intact, and returns the student profile details.

### Q7: If a user selects "Ignore and verify independently" in the Simulation Lab, why do they score 0?
**A**: Although "Ignore and verify independently" is a safe user habit, the primary objective of the simulation scenarios is to train users on threat identification. To pass a scenario (score 100), the user must actively flag the threat by selecting "Report as suspicious." This mimics corporate environments where failing to report a threat prevents the IT security team from blocking it globally.

### Q8: How does your risk score formula calculate the final risk rating?
**A**: It uses a deterministic heuristic calculation:
$$\text{Risk Score} = \min\left(100, \max\left(0, \sum(\text{Red Flag Weights}) - \sum(\text{Trust Signal Weights})\right)\right)$$
Detected red flags (such as urgency or long domains) add to the score, while trust signals (like `.edu` or `.gov` domains) subtract from it. The final score is bounded between 0 and 100 and mapped to Low, Medium, High, or Critical risk tiers.

### Q9: Why did you write custom SVGs for the dashboard charts instead of importing a library like Recharts?
**A**: Importing third-party chart libraries increases bundle size and can introduce version conflicts or runtime failures. Writing custom SVG elements styled with Tailwind provides a lightweight, highly responsive, pixel-perfect, and stable alternative that integrates seamlessly with our dark cyber-console aesthetic.

### Q10: How do you protect the system against SQL Injection or XSS attacks?
**A**:
1.  **SQL Injection**: Since we do not use a SQL database (we store data in-memory and local configs), there is no SQL parsing engine to exploit.
2.  **XSS**: React automatically escapes text content rendered in JSX, preventing attackers from injecting malicious `<script>` tags into input fields.
3.  **Data Type Safety**: FastAPI uses Pydantic to strictly validate data types at the API boundary, automatically throwing validation errors for unexpected structures.

### Q11: What is the difference between a red flag and a trust signal in your Email Risk Analyzer?
**A**:
*   **Red Flags** are indicators of compromise (IoCs) that add risk points (e.g. urgency keywords, LONG domains, executable attachments).
*   **Trust Signals** are mitigating factors that subtract risk points, indicating safety (e.g. sender email domains from trusted TLDs like `.gov` or `.edu`).

### Q12: How do you verify that Uvicorn is running correctly?
**A**: By checking the terminal output which displays `Uvicorn running on http://127.0.0.1:8000` and testing the root metadata endpoint `GET /` which returns the operational status and ethical statement.

### Q13: If this is an offline sandbox, how can it analyze "live" URLs submitted by a user?
**A**: The URL Trust Analyzer does not perform live network HTTP requests (active scanning), which could expose the server to malicious payloads or blocklists. Instead, it performs static analysis of the URL string structure itself (checking HTTPS protocol, Punycode conversion, subdomain counts, and keyword matches), allowing safe, instantaneous parsing of any link format.

### Q14: Why did you choose FastAPI over Django or Flask?
**A**: FastAPI is significantly faster than Django or Flask, supports asynchronous code execution, and has native support for Pydantic schema validation. Additionally, it generates interactive API documentation (Swagger UI) automatically, which simplifies frontend integration.

### Q15: Why is it important to convert domains to Punycode?
**A**: Punycode converts Unicode strings into an ASCII-Compatible Encoding (ACE) format (prefix `xn--`). Since modern web browsers render Unicode characters directly in the URL bar, Punycode is the only way to expose the actual underlying characters of a spoofed homograph domain, stripping away its visual deception.

### Q16: How do you handle session logout?
**A**: When the user clicks "Logout," the client sends a `POST` request to `/auth/logout` to notify the server. Simultaneously, the frontend clears the session token and user profile from `localStorage`, changing the React auth context state to null. This instantly redirects the user back to the login screen.

### Q17: What happens if the backend server goes offline while the frontend is running?
**A**: The frontend API wrapper handles network exceptions gracefully. If the server is unreachable, the login page displays a dedicated "Backend Offline" error banner, prompting the user to start the FastAPI server on port 8000.

### Q18: What is Pydantic's role in your request models?
**A**: Pydantic validates input parameter fields (such as checking that the email body is a string and that the links parameter is a list of strings). If the input format is invalid, Pydantic immediately returns an HTTP 422 Unprocessable Entity error, protecting the application from bad data formats.

### Q19: Why does your footer copyright say 2026?
**A**: The project is slated for training evaluation and internship completion in the summer of 2026. Aligned with these academic requirements, the copyright represents the execution year of the internship report.

### Q20: If this project were to go to production, what would you change in the auth system?
**A**: For a production environment, I would:
1.  Connect the auth system to a secure database (e.g. PostgreSQL) instead of an in-memory dictionary.
2.  Store JWT secrets in environment variables instead of developer fallbacks.
3.  Implement refresh tokens stored in secure, HttpOnly, SameSite cookies to protect against XSS token harvesting.
4.  Implement rate-limiting on the `/auth/login` endpoint to prevent brute-force attacks.
