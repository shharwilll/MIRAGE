# MIRAGE Dataset Testing Summary

This document explains how the project-specific dataset layer supports automated testing and module diagnostics inside the MIRAGE platform.

---

## 1. Testing Metrics & Sample Summary

The dataset layer provides structured test baselines split across files:

### Email Samples (`datasets/email_samples.csv`)
*   **Total Samples**: 30
*   **Phishing-like Labels**: 15
*   **Safe Labels**: 15
*   **Categories Covered**: 10 distinct categories.
*   **Expected Risk Distribution**:
    *   `Low`: 15 samples (Safe cases).
    *   `Medium`: 2 samples.
    *   `High`: 9 samples.
    *   `Critical`: 4 samples.

### URL Samples (`datasets/url_samples.csv`)
*   **Total Samples**: 30
*   **Risky-like Labels**: 15
*   **Safe Labels**: 15
*   **Expected Risk Distribution**:
    *   `Low`: 15 samples (Safe cases).
    *   `Medium`: 2 samples (Keywords spoofing).
    *   `High`: 11 samples (Direct IPs, long subdomains, non-standard ports).
    *   `Critical`: 2 samples (Homograph brand spoofs).

### Simulation Scenarios (`datasets/simulation_scenarios.csv`)
*   **Total Scenarios**: 8
*   **Action Options**: Standard `["Report as Phishing", "Trust/Verify", "Archive/Delete"]` choices.
*   **Difficulty Distribution**:
    *   `Easy`: 2 scenarios.
    *   `Medium`: 3 scenarios.
    *   `Hard`: 3 scenarios.

---

## 2. Module Mapping & Diagnostics Flow

The dataset layer integrates into MIRAGE to support automated and manual diagnostics:

```mermaid
graph TD
    CSV[(datasets/ CSV Files)] --> Loader(dataset_loader.py)
    Loader --> Endpoint[GET /dataset-summary]
    Loader --> Tests[Pytest test_dataset_loader.py]
    Endpoint --> UI[Dashboard dataset summary card]
```

### Module Integrations
1.  **Email Risk Analyzer**:
    *   Automated tests (e.g., in `test_dataset_loader.py`) load the 30 email records and feed them to the analyzer functions.
    *   Validates that the expected risk level matching rules align with the output classifications of the heuristic parsing engine.
2.  **URL Trust Analyzer**:
    *   Verifies that character checks, homograph flags, and IP checks accurately trigger on the 15 `risky_like` URLs.
3.  **Controlled Simulation Lab**:
    *   The 8 scenarios stored in `simulation_scenarios.csv` establish a structured database for future expandability, letting developers swap or expand mock inboxes without writing Python code structures.
4.  **Dashboard UI**:
    *   Fetches the dataset metadata dynamically to output the Sanitized Training Dataset Registry metrics card.

---

## 3. Known Limitations

*   **No DB Sync**: The CSV datasets are read dynamically from the file system. Any modifications to the CSVs take effect on the next API call or page reload, but are not synchronized to an active relational database.
*   **Static Heuristics**: The testing expected outcomes rely on rule-based flags. If the scoring engine weights in `risk_scoring.py` are altered, some test bounds might need updating to align with the new weights.
