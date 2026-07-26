from typing import List
from datetime import datetime
import random
from app.schemas.events import Event
from app.services.llm.models import CandidateStrategy

class EventGenerator:
    """
    Translates backend actions into user-facing event logs for the dashboard.
    """
    
    @staticmethod
    def generate_events(decision: CandidateStrategy, is_fallback: bool = False) -> List[Event]:
        events = []
        now_str = datetime.now().strftime("%H:%M")
        
        if decision.safety.status == "Warning":
            events.append(Event(
                id=random.randint(1000, 9999),
                type="warning",
                msg=f"Selected candidate '{decision.name}' triggered a safety warning.",
                source="Safety Validator",
                time=now_str,
                icon="AlertTriangle",
                color="text-yellow-500",
                bg="bg-yellow-500/10"
            ))
            
        if is_fallback:
            events.append(Event(
                id=random.randint(1000, 9999),
                type="error",
                msg="LLM provider unavailable. Operating on hard-coded baseline constraints.",
                source="LLM Orchestrator",
                time=now_str,
                icon="AlertTriangle",
                color="text-red-500",
                bg="bg-red-500/10"
            ))
            
        events.append(Event(
            id=random.randint(1000, 9999),
            type="success",
            msg=f"Applied strategy: {decision.name}. Setpoint adjusted to {decision.setpoint}.",
            source="Decision Engine",
            time=now_str,
            icon="CheckCircle",
            color="text-emerald-500",
            bg="bg-emerald-500/10"
        ))
        
        return events
