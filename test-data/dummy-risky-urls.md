# Dummy Risky URLs (Educational Samples Only)

This file contains 10 dummy risky URL structures used to verify URL parsing rules (e.g. homograph checks, subdomain depth, keyword spoofing). They point to safe, fictional domains.

1. **Homograph/Character Spoofing**:
   `http://paypаl.example.com/login` (Uses Cyrillic 'а' to mimic PayPal)
2. **Homograph/Character Spoofing**:
   `http://micrоsoft.example.com/office-update` (Uses Cyrillic 'о' to mimic Microsoft)
3. **Excessive Subdomain Layering**:
   `http://login.verification.secure.bank.com-verify.example.com/auth` (Layers keywords to mimic bank.com)
4. **IP Address Usage**:
   `http://192.168.1.1/login-portal` (Uses direct local IP routing for authentication forms)
5. **IP Address Usage**:
   `http://10.0.0.1/reset-password` (Internal/private IP layout representing typical spoof routers)
6. **Deceptive TLDs & Mismatch**:
   `http://google-rewards-program.example.xyz/claim` (Uses non-standard TLD with brand names)
7. **Abnormal Hyphen Count**:
   `http://secure-login-update-account-verification-support.example.net/` (High count of hyphens)
8. **Brand Spoofing Subdomain**:
   `http://netflix.com-cancel-subscription.example.org/account` (Places well-known brand as subdomain prefix)
9. **Port Number Override**:
   `http://office365-login.example.com:8080/reset` (Uses unusual ports for sensitive forms)
10. **File-extension Spoofing**:
    `http://invoice-download-pdf.example.com/invoice.exe` (Fictional download link pointing to `.exe` executable disguised as PDF)
