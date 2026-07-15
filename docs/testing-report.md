# Testing Report - MIRAGE

* **Date**: 2026-06-26
* **Tester**: Sharwil Bhujbal, Third Year Student, School of Computing
* **Institution**: MIT ADT University
* **Environment**: Localhost (FastAPI + React)
* **Status**: Passed (22 Automated backend tests + Manual frontend verification)

---

## 1. Test Summary Table

| Test Case ID | Module | Description | Expected Status | Actual Status | Remarks |
|---|---|---|---|---|---|
| TC-EMA-001 | Email Analyzer | Fake scholarship alert | High Risk | Passed | Correctly flagged with Red Flags |
| TC-EMA-002 | Email Analyzer | Fake password expiry | High Risk | Passed | Catch 2-hour expiry urgencies |
| TC-EMA-003 | Email Analyzer | Normal newsletter | Safe | Passed | Low Risk returned with trust signals |
| TC-URL-001 | URL Analyzer | Homograph link | High Risk | Passed | Identified IDN character spoof |
| TC-URL-002 | URL Analyzer | Excessive subdomains | Suspicious | Passed | Catch layering indicators |
| TC-URL-003 | URL Analyzer | Safe example domain | Safe | Passed | Low Risk and secure domain tags |
| TC-SIM-001 | Simulation Lab | Correctly reporting scam | Pass Logged | Passed | Returns score=100 and congratulatory feedback |
| TC-SIM-002 | Simulation Lab | Trusting scam message | Fail Logged | Passed | Returns score=0 and highlights missed red flags |
| TC-DASH-001 | Admin Dashboard | Analytics accuracy | Correct Ratio | Passed | Custom SVG charts map ratios correctly |
| TC-ATH-001 | Authentication | Successful login | Token Returned | Passed | Email/Password credentials validated |
| TC-ATH-002 | Authentication | Failed login | HTTP 401 | Passed | Rejects bad passwords and incorrect emails |
| TC-ATH-003 | Authentication | Fetch Profile (/me) | Profile Return | Passed | Valid Bearer token authenticated |
| TC-ATH-004 | Authentication | Protect Route | Redirect Login | Passed | Direct URL loads block missing tokens |

---

## 2. Test Run Details

Automated backend unit tests are compiled using pytest. Output:

```text
platform win32 -- Python 3.12.5, pytest-9.1.1, pluggy-1.6.0
rootdir: D:\Internship Project\mirage-cyber-awareness-system\backend
plugins: anyio-4.14.1
collected 22 items

tests\test_api.py ......                                                 [ 27%]
tests\test_auth.py ........                                              [ 63%]
tests\test_email_analyzer.py ..                                          [ 72%]
tests\test_simulation.py ....                                            [ 90%]
tests\test_url_analyzer.py ..                                            [100%]

======================== 22 passed, 1 warning in 2.26s ========================
```
