# app/main.py
from fastapi import FastAPI, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from app.config import settings
from app.models import (
    EmailAnalysisRequest,
    AnalysisResponse,
    URLAnalysisRequest,
    ScenarioResponse,
    SimulationSubmitRequest,
    SimulationSubmitResponse,
    DashboardSummaryResponse,
    RedFlagFrequency
)
from app.detection.email_analyzer import analyze_email_details
from app.detection.url_analyzer import analyze_url_details
from app.simulation.scenarios import get_all_scenarios
from app.simulation.awareness_scoring import grade_response
from app.auth.routes import router as auth_router
from app.utils.rate_limiter import analyzer_limiter, simulation_limiter
from app.data.dataset_loader import get_dataset_summary

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend services for the MIRAGE Digital Trust Risk System."
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for local sandbox development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom HTTP Middleware to inject defensive security headers and handle caching controls
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    
    # Disable client-side caching for sensitive authentication endpoints
    if request.url.path.startswith("/auth"):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    return response

app.include_router(auth_router)

# --- 1. Root Metadata Route ---
@app.get("/", status_code=status.HTTP_200_OK)
def read_root():
    return {
        "project_name": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "status": "Operational (Planning Phase Setup Done)",
        "ethical_use_statement": settings.ETHICAL_STATEMENT
    }

# --- 2. Email Risk Analyzer Route ---
@app.post("/analyze-email", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
def analyze_email(payload: EmailAnalysisRequest, request: Request):
    client_ip = request.client.host if request.client else "unknown"
    analyzer_limiter.check_limit(client_ip)
    try:
        return analyze_email_details(payload)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during email risk analysis: {str(e)}"
        )

# --- 3. URL Trust Analyzer Route ---
@app.post("/analyze-url", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
def analyze_url(payload: URLAnalysisRequest, request: Request):
    client_ip = request.client.host if request.client else "unknown"
    analyzer_limiter.check_limit(client_ip)
    try:
        return analyze_url_details(payload)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred during URL trust analysis: {str(e)}"
        )

# --- 4. Simulation Scenarios Route ---
@app.get("/simulation-scenarios", response_model=List[ScenarioResponse], status_code=status.HTTP_200_OK)
def get_scenarios():
    try:
        return get_all_scenarios()
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch simulation scenarios: {str(e)}"
        )

# --- 5. Submit Simulation Response Route ---
@app.post("/submit-simulation-response", response_model=SimulationSubmitResponse, status_code=status.HTTP_200_OK)
def submit_response(payload: SimulationSubmitRequest, request: Request):
    client_ip = request.client.host if request.client else "unknown"
    simulation_limiter.check_limit(client_ip)
    try:
        return grade_response(payload.scenario_id, payload.selected_action)
    except ValueError as val_err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(val_err)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to grade simulation response: {str(e)}"
        )

# --- 6. Dashboard Summary Route ---
@app.get("/dashboard-summary", response_model=DashboardSummaryResponse, status_code=status.HTTP_200_OK)
def get_dashboard_summary():
    # Return mock aggregated statistics to simulate organizational security posture
    return DashboardSummaryResponse(
        total_simulations=1240,
        average_awareness_score=82.5,
        high_risk_emails_detected=482,
        risky_urls_detected=324,
        most_common_red_flags=[
            RedFlagFrequency(flag="Urgent deadline pressure language", count=182),
            RedFlagFrequency(flag="Insecure HTTP linkages", count=143),
            RedFlagFrequency(flag="Generic greetings (unpersonalized)", count=121),
            RedFlagFrequency(flag="Brand domain/display mismatching", count=98),
            RedFlagFrequency(flag="Executable attachment payload threat", count=45)
        ],
        module_status={
            "email_risk_analyzer": "operational",
            "url_trust_analyzer": "operational",
            "controlled_simulation_lab": "operational",
            "awareness_feedback_engine": "operational",
            "dashboard_metrics_core": "operational"
        }
    )

# --- 7. Dataset Summary Route ---
@app.get("/dataset-summary", status_code=status.HTTP_200_OK)
def get_datasets_overview():
    """Returns aggregated metadata metrics of the local educational dataset."""
    try:
        return get_dataset_summary()
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch dataset summary: {str(e)}"
        )
