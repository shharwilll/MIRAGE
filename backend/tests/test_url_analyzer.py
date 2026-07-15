# tests/test_url_analyzer.py
from app.models import URLAnalysisRequest
from app.detection.url_analyzer import analyze_url_details

def test_risky_url_analysis():
    # Setup homograph & insecure URL
    req = URLAnalysisRequest(url="http://paypаl.example.com/login")
    result = analyze_url_details(req)
    assert result.risk_score >= 50
    assert result.risk_level in ["High", "Critical"]
    assert any("Homograph" in flag or "Insecure" in flag or "Keywords" in flag for flag in result.red_flags)

def test_safe_url_analysis():
    # Setup standard safe documentation URL
    req = URLAnalysisRequest(url="https://docs.example.org/getting-started")
    result = analyze_url_details(req)
    assert result.risk_score < 25
    assert result.risk_level == "Low"
    assert any("Secure Protocol" in sig for sig in result.trust_signals)
    assert any("Safe Sandbox Domain" in sig for sig in result.trust_signals)
