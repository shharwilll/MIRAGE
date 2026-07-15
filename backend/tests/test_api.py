# tests/test_api.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_api_root():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["project_name"] == "MIRAGE"
    assert "ethical_use_statement" in data

def test_api_analyze_email_route():
    payload = {
        "sender": "rewards@scholarship-awards-dept-verification.example.com",
        "subject": "URGENT: Complete Your Scholarship Registration Immediately!",
        "body": "Congratulations! Click here to claim your scholarship funds immediately.",
        "links": ["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
        "attachments": []
    }
    response = client.post("/analyze-email", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "risk_score" in data
    assert data["risk_level"] in ["High", "Critical"]
    assert "red_flags" in data

def test_api_analyze_url_route():
    payload = {"url": "http://paypаl.example.com/login"}
    response = client.post("/analyze-url", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "risk_score" in data
    assert "red_flags" in data

def test_api_simulation_scenarios_route():
    response = client.get("/simulation-scenarios")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 5
    assert data[0]["scenario_id"] == "sim_scholarship"

def test_api_submit_simulation_response_route():
    payload = {
        "scenario_id": "sim_scholarship",
        "selected_action": "Report as Phishing"
    }
    response = client.post("/submit-simulation-response", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["score"] == 100
    assert "correct_action" in data

def test_api_dashboard_summary_route():
    response = client.get("/dashboard-summary")
    assert response.status_code == 200
    data = response.json()
    assert data["total_simulations"] > 0
    assert "average_awareness_score" in data
    assert "module_status" in data
