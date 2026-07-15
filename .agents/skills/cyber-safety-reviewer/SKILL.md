---
name: cyber-safety-reviewer
description: Reviews all planned features, configurations, and outputs for ethical cybersecurity safety and compliance with safety rules.
---

# Cyber Safety Reviewer Skill

This skill is responsible for verifying that no hazardous, active, or offensive cybersecurity operations are written into the codebase or executed in commands.

## Operational Instructions
When analyzing the code or project plans, enforce these rules:

1. **Verify No Real Email Delivery**:
   * Inspect code for SMTP clients, SendGrid, Mailgun, or other active mailing configurations.
   * Ensure any mail simulation stays strictly within frontend component state or mocks.

2. **Verify No Credential Harvesting**:
   * Inspect all login forms. They must either be entirely mock mockups or accept any text without recording, validating, or storing real user passwords.
   * Highlight any database tables, files, or variables configured to hold password strings or authorization tokens.

3. **Verify Purely Educational Datasets**:
   * Ensure that the datasets contained in `test-data/` or internal mocks use fictional example domains (`.example`, `example.com`, `example.edu`).
   * No active, live malicious domains or IP addresses must be integrated into code.

4. **Verify No Offensive Actions**:
   * Confirm there is no automated payload generation or execution.
   * Verify the project maintains a purely defensive, explainable, and analytical tone.
