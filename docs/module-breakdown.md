# Module Breakdown - MIRAGE Architectural Specifications

This document outlines the operational mechanisms, data definitions, and structural purpose of each core module in MIRAGE.

---

## 1. Email Risk Analyzer
* **Purpose**: Parse email text and metadata to determine risk factors.
* **Inputs**:
  * `sender_address`: Email string.
  * `reply_to_address`: Email string (optional).
  * `subject`: Subject line string.
  * `body`: Message text content.
* **Processing Heuristics**:
  * **Domain Alignment**: Checks if the domain in `sender_address` matches `reply_to_address`. Mismatches indicate spoofing (+30 risk points).
  * **Urgency Parser**: Scans `subject` and `body` for urgency terms (e.g. "immediate", "suspend", "action required") (+20 points).
  * **Generic Greetings**: Flags salutations like "Dear Customer" or "Valued User" (+15 points).
  * **Links count**: Evaluates the number of links in the body. If high, flags suspicious link denseness (+10 points).
* **Outputs**:
  * `risk_score` (0-100).
  * `risk_category` ("Safe", "Suspicious", "High Risk").
  * `matched_rules` (List of objects containing rule IDs, descriptions, and point weight).
* **Project Depth**: Demonstrates text parsing capability, rule-based algorithmic design, and explainable score compilation.

---

## 2. URL Trust Analyzer
* **Purpose**: Inspect links for visual spoofing, typo-squatting, and deceptive subdomain layering.
* **Inputs**:
  * `url`: A string input representing a hyperlink.
* **Processing Heuristics**:
  * **Homograph Checker**: Checks for mixed-script letters or non-ASCII characters that mimic standard letters (e.g. a Cyrillic 'а' replacing a Latin 'a') (+40 points).
  * **Subdomain Layering**: Flags URLs with excessive subdomains (e.g. `login.paypal.com.verify-accounts.example.com`) (+30 points).
  * **IP Address usage**: Flags URLs using IP addresses directly instead of domain names (e.g. `http://192.168.1.1/login`) (+25 points).
  * **Hyphen Usage**: Scans for abnormal hyphen count in domain names (+15 points).
* **Outputs**:
  * `risk_score` (0-100).
  * `risk_category` ("Safe", "Suspicious", "High Risk").
  * `red_flags` (Detailed breakdown of suspicious domain segments).
* **Project Depth**: Shows understanding of network protocols, DNS representations, and visual identity spoofing attacks.

---

## 3. Controlled Simulation Lab
* **Purpose**: Safe, interactive sandbox displaying a mock inbox to test users' analysis skills.
* **Inputs**:
  * User selection: "Report as Phishing", "Mark as Safe", or "Archive".
* **Processing Heuristics**:
  * Fetches pre-defined educational scenarios (safe/malicious mix).
  * Compares user decisions with the ground truth.
  * Updates local session records and saves analytics payload.
* **Outputs**:
  * Success/failure status.
  * Correct choices vs. user choices.
* **Project Depth**: Provides interactive application flows, state transition management, and realistic educational user experiences.

---

## 4. Awareness Feedback Engine
* **Purpose**: Deliver clear explanations of matched threat indicators directly to the UI.
* **Inputs**:
  * List of triggered rules from analyzers or simulator.
* **Processing Heuristics**:
  * Maps rule codes to educational micro-copy (e.g., "The link points to example.com, not the bank. Always inspect the right-most domain segment!").
* **Outputs**:
  * List of educational tips and warning snippets.
* **Project Depth**: Emphasizes the defensive, educational focus of the project, differentiating it from an aggressive detection tool.

---

## 5. Admin Dashboard
* **Purpose**: Visualize aggregated performance and statistics.
* **Inputs**:
  * Historical log of simulation attempts and scanner submissions.
* **Processing Heuristics**:
  * Calculates passing rates.
  * Determines which mock scenario was most frequently failed.
  * Measures scanning activity over time.
* **Outputs**:
  * JSON payload of aggregates parsed by Recharts in the React frontend.
* **Project Depth**: Demonstrates data aggregation, state-based metrics processing, and dashboard graphics execution.

---

## 6. Documentation and Testing
* **Purpose**: Validate code performance and organize report materials.
* **Inputs**: Python test scripts, test-data suites.
* **Processing Heuristics**: Verify API outputs against expected categories for all test-data emails.
* **Outputs**: Academic reports, system blueprints, and testing logs.
* **Project Depth**: Ensures compliance with internship requirements, proving code stability, originality, and completeness.
