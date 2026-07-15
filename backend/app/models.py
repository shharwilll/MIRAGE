# app/models.py
from pydantic import BaseModel, Field
from typing import List, Dict, Optional

# --- Email Analyzer Models ---
class EmailAnalysisRequest(BaseModel):
    sender: str = Field(..., description="Email sender address or display name")
    subject: str = Field(..., description="Email subject line")
    body: str = Field(..., description="Email body text content")
    links: List[str] = Field(default_factory=list, description="List of links extracted from the email")
    attachments: List[str] = Field(default_factory=list, description="List of filenames attached to the email")

class AnalysisResponse(BaseModel):
    risk_score: int = Field(..., ge=0, le=100, description="Risk score from 0 (Safe) to 100 (Critical)")
    risk_level: str = Field(..., description="Risk tier: Low, Medium, High, Critical")
    red_flags: List[str] = Field(..., description="List of suspicious indicator codes/descriptions found")
    trust_signals: List[str] = Field(..., description="List of safe indicator codes/descriptions found")
    explanation: str = Field(..., description="Comprehensive explanation of the risk assessment")
    recommended_action: str = Field(..., description="Recommended defensive action for the user")

# --- URL Analyzer Models ---
class URLAnalysisRequest(BaseModel):
    url: str = Field(..., description="The target URL to analyze")

# --- Simulation Models ---
class MockEmailContent(BaseModel):
    sender: str
    reply_to: Optional[str] = None
    subject: str
    body: str
    links: List[str] = Field(default_factory=list)
    attachments: List[str] = Field(default_factory=list)

class ScenarioResponse(BaseModel):
    scenario_id: str = Field(..., description="Unique scenario identifier")
    title: str = Field(..., description="Academic scenario title")
    mock_email_content: MockEmailContent = Field(..., description="Pre-coded mock email payload")
    visible_red_flags: List[str] = Field(..., description="List of warning signs in this message")
    possible_actions: List[str] = Field(..., description="List of possible responses (e.g. Trust, Report, Archive)")
    correct_action: str = Field(..., description="The correct ethical choice")
    explanation: str = Field(..., description="Detailed feedback explanation")
    learning_tip: str = Field(..., description="Core educational takeaway")

class SimulationSubmitRequest(BaseModel):
    scenario_id: str = Field(..., description="Target scenario identifier")
    selected_action: str = Field(..., description="Action chosen by the user")

class SimulationSubmitResponse(BaseModel):
    score: int = Field(..., description="Points awarded for the decision (0 or 100)")
    feedback: str = Field(..., description="Evaluation summary of the action")
    red_flags_missed: List[str] = Field(..., description="List of warning indicators the user failed to notice if they chose incorrectly")
    correct_action: str = Field(..., description="The correct action that should have been taken")
    learning_tip: str = Field(..., description="Key cybersecurity lesson")

# --- Dashboard Models ---
class RedFlagFrequency(BaseModel):
    flag: str
    count: int

class DashboardSummaryResponse(BaseModel):
    total_simulations: int = Field(..., description="Total simulation scenarios run in mock statistics")
    average_awareness_score: float = Field(..., description="Average awareness rating (percentage)")
    high_risk_emails_detected: int = Field(..., description="Mock count of phishing emails flagged")
    risky_urls_detected: int = Field(..., description="Mock count of malicious urls validated")
    most_common_red_flags: List[RedFlagFrequency] = Field(..., description="Ranking list of frequent threat markers")
    module_status: Dict[str, str] = Field(..., description="System modules health check states")
