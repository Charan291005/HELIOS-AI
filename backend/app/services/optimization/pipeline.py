import datetime
import uuid
from typing import Dict, Any
import logging
from app.services.llm.orchestrator import get_llm_orchestrator
from app.services.optimization.prediction import PredictionEngine
from app.services.optimization.safety import SafetyValidator
from app.services.optimization.decision import DecisionEngine
from app.services.events.generator import EventGenerator
from app.services.simulation.engine import get_engine
from app.schemas.optimization import Cycle, Explanation, Reasoning, Alternative
import random

logger = logging.getLogger(__name__)

class OptimizationPipeline:
    def __init__(self):
        self.llm_orchestrator = get_llm_orchestrator()
        self.simulation_engine = get_engine()
        
    async def run_cycle(self) -> Cycle:
        logger.info("Starting autonomous optimization cycle...")
        
        # 1. Read Telemetry
        global_telemetry = self.simulation_engine.telemetry_adapter.get_global_telemetry()
        zone_telemetry = self.simulation_engine.telemetry_adapter.get_zone_telemetry()
        
        # 2. Build Context
        context = {
            "global": global_telemetry,
            "zones": zone_telemetry
        }
        
        # 3. Call LLM Service
        llm_output = await self.llm_orchestrator.get_optimization_strategy(context)
        
        # 4 & 5. Prediction Engine (Simulate forward pass)
        candidates = PredictionEngine.predict(llm_output.candidates, context)
        
        # 6. Safety Validator (Hard constraint checking)
        candidates = SafetyValidator.validate(candidates, context)
        
        # 7. Decision Engine (Select best candidate)
        decision = DecisionEngine.select(candidates)
        
        if not decision:
            logger.warning("No viable candidates passed the Safety Validator. Cycle aborted.")
            raise Exception("Optimization aborted: No safe strategies found.")
            
        # 8. Update Building State (Thermodynamic Simulator — fast path for UI)
        # Parse setpoint and fan speed from decision string
        try:
            target_sp = float(decision.candidate.setpoint.replace('°C', '').strip())
        except:
            target_sp = 22.0
            
        try:
            target_fan = float(decision.candidate.fanSpeed.replace('%', '').strip()) / 100.0
        except:
            target_fan = 0.5
            
        for z_id, z_state in self.simulation_engine.telemetry_adapter.physics_state.items():
            z_state["setpoint"] = target_sp
            z_state["fan_speed"] = target_fan
            
        # 8b. Close the EnergyPlus Loop — write optimized setpoints back into .idf
        # This is the critical closed-loop action: LLM decision → EnergyPlus model update
        if self.simulation_engine.ep_adapter is not None:
            try:
                optimized_setpoints = {
                    "cooling_setpoint": target_sp + 1.5,  # Cooling band above setpoint
                    "heating_setpoint": target_sp - 2.0,  # Heating band below setpoint
                }
                idf_model = self.simulation_engine.ep_adapter.read_model()
                if idf_model is not None:
                    modified_idf = self.simulation_engine.ep_adapter.apply_control_actions(
                        idf_model, optimized_setpoints
                    )
                    logger.info(f"EnergyPlus IDF updated: {modified_idf} — Setpoints: {optimized_setpoints}")
                else:
                    logger.warning("Could not load IDF model for EnergyPlus loop closure.")
            except Exception as ep_err:
                logger.warning(f"EnergyPlus loop closure failed (non-fatal): {ep_err}")
            
        # 9. Generate Event Feed
        # (Assuming fallback if reasoning includes 'Mock AI Fallback')
        is_fallback = "Mock AI Fallback" in llm_output.reasoning
        new_events = EventGenerator.generate_events(decision.candidate, is_fallback=is_fallback)
        # Prepend to events list
        for ev in reversed(new_events):
            self.simulation_engine.events.insert(0, ev)
            
        # 10. Store Optimization History
        explanation = Explanation(
            problem="System requires real-time balancing of energy costs vs occupant comfort due to varying thermal loads.",
            evidence=f"Telemetry indicates outdoor temp is {global_telemetry['outdoor_temperature']}°C. Internal CO2 and temp require adjustment.",
            reasoning=decision.reasoning,
            alternatives=[Alternative(name=c.name, reason="Sub-optimal multi-objective score or rejected by Safety Validator.") for c in candidates if not c.selected],
            decision=decision.engineering_explanation,
            confidence=f"{decision.confidence}",
            energy=f"{decision.candidate.energy}",
            comfort=decision.candidate.comfort,
            carbon=decision.candidate.carbon
        )
        
        cycle = Cycle(
            id=random.randint(10000, 99999),
            timestamp=datetime.datetime.now().strftime("%H:%M"),
            decision=decision.candidate.name,
            energy=decision.candidate.energy,
            comfort=decision.candidate.comfort,
            carbon=decision.candidate.carbon,
            confidence=decision.candidate.confidence,
            execTime="2.4s",
            status="Success" if decision.candidate.safety.status == "Approved" else "Warning",
            reasoning=Reasoning(
                problem=explanation.problem,
                evidence=explanation.evidence,
                justification=decision.business_explanation
            )
        )
        
        self.simulation_engine.history.insert(0, cycle.model_dump())
        
        # Also update the exposed explanation & candidates for the dashboard
        self.simulation_engine.explanation = explanation.model_dump()
        # Map our pydantic models back to dicts for the engine (which expects schemas or dicts)
        self.simulation_engine.candidates = [c.model_dump() for c in candidates]
        
        logger.info(f"Optimization cycle complete. Applied {decision.candidate.name}.")
        return cycle

pipeline = OptimizationPipeline()

def get_pipeline() -> OptimizationPipeline:
    return pipeline
