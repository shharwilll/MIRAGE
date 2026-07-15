# tests/test_dataset_loader.py
from fastapi.testclient import TestClient
from app.main import app
from app.data.dataset_loader import (
    load_email_samples,
    load_url_samples,
    load_simulation_scenarios,
    get_dataset_summary
)

client = TestClient(app)

def test_load_email_samples():
    emails = load_email_samples()
    assert isinstance(emails, list)
    assert len(emails) == 30
    
    # Check first item schema
    first = emails[0]
    required_keys = {
        "id", "label", "category", "sender", "subject", 
        "body", "links", "attachments", "expected_risk_level", 
        "expected_red_flags", "notes"
    }
    assert required_keys.issubset(first.keys())
    assert isinstance(first["links"], list)
    assert isinstance(first["attachments"], list)
    assert isinstance(first["expected_red_flags"], list)
    
    # Check balance
    phishing_count = sum(1 for e in emails if e["label"] == "phishing_like")
    safe_count = sum(1 for e in emails if e["label"] == "safe")
    assert phishing_count == 15
    assert safe_count == 15

def test_load_url_samples():
    urls = load_url_samples()
    assert isinstance(urls, list)
    assert len(urls) == 30
    
    first = urls[0]
    required_keys = {"id", "label", "url", "category", "expected_risk_level", "expected_red_flags", "notes"}
    assert required_keys.issubset(first.keys())
    assert isinstance(first["expected_red_flags"], list)
    
    risky_count = sum(1 for u in urls if u["label"] == "risky_like")
    safe_count = sum(1 for u in urls if u["label"] == "safe")
    assert risky_count == 15
    assert safe_count == 15

def test_load_simulation_scenarios():
    scenarios = load_simulation_scenarios()
    assert isinstance(scenarios, list)
    assert len(scenarios) == 8
    
    first = scenarios[0]
    required_keys = {
        "scenario_id", "title", "category", "mock_sender", "subject", 
        "body", "link_shown", "action_options", "correct_action", 
        "red_flags", "learning_tip", "difficulty_level"
    }
    assert required_keys.issubset(first.keys())
    assert isinstance(first["action_options"], list)
    assert isinstance(first["red_flags"], list)

def test_get_dataset_summary():
    summary = get_dataset_summary()
    assert summary["total_email_samples"] == 30
    assert summary["phishing_like_email_samples"] == 15
    assert summary["safe_email_samples"] == 15
    assert summary["total_url_samples"] == 30
    assert summary["risky_like_url_samples"] == 15
    assert summary["safe_url_samples"] == 15
    assert summary["total_simulation_scenarios"] == 8
    assert "sanitized" in summary["dataset_ethics_note"].lower()

def test_dataset_summary_endpoint():
    response = client.get("/dataset-summary")
    assert response.status_code == 200
    data = response.json()
    assert data["total_email_samples"] == 30
    assert data["total_url_samples"] == 30
    assert data["total_simulation_scenarios"] == 8
    assert "sanitized" in data["dataset_ethics_note"].lower()
