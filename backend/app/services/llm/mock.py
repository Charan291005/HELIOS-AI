from typing import Dict, Any
import datetime
from app.services.llm.provider import ILLMProvider
from app.services.llm.models import LLMDecisionOutput, CandidateStrategy

class MockProvider(ILLMProvider):
    """
    A deterministic mock provider used as a graceful fallback when 
    the external LLM API is unavailable, or for testing.
    """
    
    async def generate_strategy(self, context: Dict[str, Any]) -> LLMDecisionOutput:
        # Determine some dynamic values based on context to make it seem slightly intelligent
        outdoor_temp = context.get("global", {}).get("outdoor_temperature", 25.0)
        
        reasoning = f"Mock AI Fallback triggered. Outdoor temperature is {outdoor_temp}°C."
        if outdoor_temp > 30.0:
            reasoning += " Activating aggressive pre-cooling fallback."
            decision_name = "Aggressive Pre-cooling"
        else:
            reasoning += " Defaulting to Baseline Drift."
            decision_name = "Optimized Baseline Drift"

        candidate1 = CandidateStrategy(
            id="A",
            name="Aggressive Pre-cooling",
            setpoint="20.5°C",
            fanSpeed="85%",
            vent="20%",
            energy="+15%",
            comfort="98/100",
            carbon="+5%",
            confidence="94%",
            selected=(decision_name == "Aggressive Pre-cooling")
        )
        
        candidate2 = CandidateStrategy(
            id="B",
            name="Dynamic Load Shedding",
            setpoint="24.0°C",
            fanSpeed="40%",
            vent="10%",
            energy="-20%",
            comfort="82/100",
            carbon="-25%",
            confidence="98%",
            selected=(decision_name == "Dynamic Load Shedding")
        )
        
        candidate3 = CandidateStrategy(
            id="C",
            name="Optimized Baseline Drift",
            setpoint="22.5°C",
            fanSpeed="55%",
            vent="15%",
            energy="-8%",
            comfort="94/100",
            carbon="-12%",
            confidence="96%",
            selected=(decision_name == "Optimized Baseline Drift")
        )

        return LLMDecisionOutput(
            reasoning=reasoning,
            candidates=[candidate1, candidate2, candidate3],
            expected_savings_inr=120.5,
            comfort_impact="94/100 (Optimal)",
            carbon_impact="-12% Intensity",
            confidence_score=99.0,
            business_explanation="The system is running on a safe, deterministic fallback routine to ensure uninterrupted comfort and efficiency while cloud AI services are unavailable.",
            engineering_explanation="LLM Orchestrator triggered the graceful fallback provider. Executing hard-coded safe bounds strategies."
        )
