# tests/test_auth.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_login_success():
    payload = {
        "email": "sharwil@mirage.local",
        "password": "Mirage@2026"
    }
    response = client.post("/auth/login", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["name"] == "Sharwil Bhujbal"
    assert data["user"]["email"] == "sharwil@mirage.local"
    assert data["user"]["academic_detail"] == "Third Year Student, School of Computing"
    assert data["user"]["institution"] == "MIT ADT University"

def test_login_failed_wrong_password():
    payload = {
        "email": "sharwil@mirage.local",
        "password": "WrongPassword@123"
    }
    response = client.post("/auth/login", json=payload)
    assert response.status_code == 401
    assert "detail" in response.json()

def test_login_failed_wrong_email():
    payload = {
        "email": "wrong_email@mirage.local",
        "password": "Mirage@2026"
    }
    response = client.post("/auth/login", json=payload)
    assert response.status_code == 401

def test_get_me_success():
    # Login first to get token
    login_payload = {
        "email": "sharwil@mirage.local",
        "password": "Mirage@2026"
    }
    login_resp = client.post("/auth/login", json=login_payload)
    assert login_resp.status_code == 200
    token = login_resp.json()["access_token"]

    # Request /auth/me with valid token
    headers = {"Authorization": f"Bearer {token}"}
    me_resp = client.get("/auth/me", headers=headers)
    assert me_resp.status_code == 200
    me_data = me_resp.json()
    assert me_data["name"] == "Sharwil Bhujbal"
    assert me_data["email"] == "sharwil@mirage.local"
    assert me_data["academic_detail"] == "Third Year Student, School of Computing"
    assert me_data["institution"] == "MIT ADT University"

def test_get_me_missing_token():
    response = client.get("/auth/me")
    assert response.status_code == 401

def test_get_me_invalid_token():
    headers = {"Authorization": "Bearer invalid_or_expired_token_value_xyz"}
    response = client.get("/auth/me", headers=headers)
    assert response.status_code == 401

def test_logout_endpoint():
    response = client.post("/auth/logout")
    assert response.status_code == 200
    assert "message" in response.json()

def test_existing_endpoints_still_work():
    # Verification that the existing POST /analyze-email works
    email_payload = {
        "sender": "rewards@scholarship-awards-dept-verification.example.com",
        "subject": "URGENT: Complete Your Scholarship Registration Immediately!",
        "body": "Congratulations! Click here to claim your scholarship funds immediately.",
        "links": ["http://verify.excellence-scholarships-portal.example.com/claim-awards"],
        "attachments": []
    }
    response = client.post("/analyze-email", json=email_payload)
    assert response.status_code == 200
    data = response.json()
    assert "risk_score" in data
    assert data["risk_level"] in ["High", "Critical"]

    # Verification that the existing POST /analyze-url works
    url_payload = {"url": "http://paypаl.example.com/login"}
    response = client.post("/analyze-url", json=url_payload)
    assert response.status_code == 200
    assert "risk_score" in response.json()
