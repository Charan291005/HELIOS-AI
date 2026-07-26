from pydantic import BaseModel
from typing import List

class SafetyStatus(BaseModel):
    status: str
    reasons: List[str]
    severity: str
    risk: str

class CandidateStrategy(BaseModel):
    id: str
    name: str
    setpoint: str
    fanSpeed: str
    vent: str
    energy: str
    comfort: str
    carbon: str
    confidence: str
    safety: SafetyStatus = None # type: ignore
    selected: bool

class LLMDecisionOutput(BaseModel):
    reasoning: str
    candidates: List[CandidateStrategy]
    expected_savings_inr: float
    comfort_impact: str
    carbon_impact: str
    confidence_score: float
    business_explanation: str
    engineering_explanation: str
