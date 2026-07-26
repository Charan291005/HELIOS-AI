from pydantic import BaseModel
from typing import List, Optional

class Reasoning(BaseModel):
    problem: str
    evidence: str
    justification: str

class Cycle(BaseModel):
    id: int
    timestamp: str
    decision: str
    energy: str
    comfort: str
    carbon: str
    confidence: str
    execTime: str
    status: str
    reasoning: Reasoning

class Alternative(BaseModel):
    name: str
    reason: str

class Explanation(BaseModel):
    problem: str
    evidence: str
    reasoning: str
    alternatives: List[Alternative]
    decision: str
    confidence: str
    energy: str
    comfort: str
    carbon: str

class SafetyStatus(BaseModel):
    status: str
    reasons: List[str]
    severity: str
    risk: str

class Candidate(BaseModel):
    id: str
    name: str
    setpoint: str
    fanSpeed: str
    vent: str
    energy: str
    comfort: str
    carbon: str
    confidence: str
    safety: SafetyStatus
    selected: bool
