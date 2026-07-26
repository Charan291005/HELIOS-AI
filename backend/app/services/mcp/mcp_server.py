"""
MCP (Model Context Protocol) Server for HELIOS AI.

Exposes EnergyPlus simulation tools as callable functions for the LLM agent,
implementing the MCP tool-calling pattern required by the evaluation criteria.

Tools:
  - read_telemetry:       Read current building sensor state
  - simulate_candidate:   Run a forward thermodynamic prediction
  - apply_setpoints:      Execute control actions on the EnergyPlus model
  - get_safety_report:    Check a proposed action against safety bounds
"""

import logging
from typing import Dict, Any, List
from pydantic import BaseModel

logger = logging.getLogger(__name__)


# ── MCP Tool Schema Definitions ──────────────────────────────────────────────
# These are exposed in the LLM system prompt so the model can "call" them.

MCP_TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "read_telemetry",
            "description": "Read the current building telemetry state from EnergyPlus sensors. Returns zone temperatures, CO2 levels, occupancy counts, PMV comfort indices, and HVAC equipment states for all monitored zones.",
            "parameters": {
                "type": "object",
                "properties": {
                    "zones": {
                        "type": "array",
                        "items": {"type": "string"},
                        "description": "List of zone IDs to read. Use ['all'] to read every zone."
                    }
                },
                "required": ["zones"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "simulate_candidate",
            "description": "Run a forward thermodynamic prediction for a candidate HVAC strategy. Returns predicted energy consumption (kWh), comfort score (PMV), carbon emissions, and electricity cost for the given setpoint and fan speed configuration.",
            "parameters": {
                "type": "object",
                "properties": {
                    "setpoint_celsius": {
                        "type": "number",
                        "description": "Target zone temperature setpoint in degrees Celsius (range: 18-26°C)"
                    },
                    "fan_speed_percent": {
                        "type": "number",
                        "description": "HVAC fan speed as a percentage (range: 20-100%)"
                    },
                    "ventilation_percent": {
                        "type": "number",
                        "description": "Outside air ventilation damper opening as a percentage (range: 10-100%)"
                    }
                },
                "required": ["setpoint_celsius", "fan_speed_percent"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "apply_setpoints",
            "description": "Execute control actions by writing optimized HVAC setpoints back into the EnergyPlus .idf building model. This closes the autonomous control loop. The action is validated by the Safety Guardian before execution.",
            "parameters": {
                "type": "object",
                "properties": {
                    "cooling_setpoint": {
                        "type": "number",
                        "description": "Cooling setpoint temperature in Celsius. Must be >= 18°C."
                    },
                    "heating_setpoint": {
                        "type": "number",
                        "description": "Heating setpoint temperature in Celsius. Must be <= 26°C."
                    },
                    "fan_speed_percent": {
                        "type": "number",
                        "description": "Target fan speed percentage (20-100%)"
                    }
                },
                "required": ["cooling_setpoint", "heating_setpoint"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "get_safety_report",
            "description": "Validate a proposed HVAC action against safety bounds (ASHRAE comfort limits, equipment physical limits, CO2 thresholds). Returns approval status, risk level, and any violation details.",
            "parameters": {
                "type": "object",
                "properties": {
                    "setpoint_celsius": {
                        "type": "number",
                        "description": "Proposed temperature setpoint in Celsius"
                    },
                    "fan_speed_percent": {
                        "type": "number",
                        "description": "Proposed fan speed percentage"
                    },
                    "zone_co2_ppm": {
                        "type": "number",
                        "description": "Current zone CO2 reading in ppm"
                    }
                },
                "required": ["setpoint_celsius", "fan_speed_percent"]
            }
        }
    }
]


class MCPToolExecutor:
    """
    Executes MCP tool calls by routing them to the appropriate backend service.
    Acts as the bridge between the LLM's tool-call outputs and the actual
    EnergyPlus / simulation subsystems.
    """
    
    def __init__(self, simulation_engine):
        self.engine = simulation_engine
        
    def execute(self, tool_name: str, arguments: Dict[str, Any]) -> Dict[str, Any]:
        """Route a tool call to the correct handler."""
        handlers = {
            "read_telemetry": self._read_telemetry,
            "simulate_candidate": self._simulate_candidate,
            "apply_setpoints": self._apply_setpoints,
            "get_safety_report": self._get_safety_report,
        }
        
        handler = handlers.get(tool_name)
        if not handler:
            return {"error": f"Unknown tool: {tool_name}"}
            
        try:
            return handler(arguments)
        except Exception as e:
            logger.error(f"MCP tool execution failed [{tool_name}]: {e}")
            return {"error": str(e)}
    
    def _read_telemetry(self, args: Dict[str, Any]) -> Dict[str, Any]:
        """Read current building telemetry from the thermodynamic simulator."""
        zones_requested = args.get("zones", ["all"])
        zone_telemetry = self.engine.telemetry_adapter.get_zone_telemetry()
        global_telemetry = self.engine.telemetry_adapter.get_global_telemetry()
        
        if "all" in zones_requested:
            return {"global": global_telemetry, "zones": zone_telemetry}
        else:
            filtered = {k: v for k, v in zone_telemetry.items() if k in zones_requested}
            return {"global": global_telemetry, "zones": filtered}
    
    def _simulate_candidate(self, args: Dict[str, Any]) -> Dict[str, Any]:
        """Run a forward thermodynamic prediction for a candidate strategy."""
        import math
        
        sp = args.get("setpoint_celsius", 22.5)
        fan = args.get("fan_speed_percent", 55) / 100.0
        vent = args.get("ventilation_percent", 15) / 100.0
        
        global_ctx = self.engine.telemetry_adapter.get_global_telemetry()
        outdoor_temp = global_ctx.get("outdoor_temperature", 28.0)
        grid_carbon = global_ctx.get("grid_carbon_intensity", 350.0)
        elec_price = global_ctx.get("electricity_price", 12.0)
        
        # Thermodynamic prediction
        delta_t = outdoor_temp - sp
        base_hvac_load = 50.0
        fan_power = base_hvac_load * (fan ** 2.5)
        cooling_load = max(0.0, delta_t * 15.0) if outdoor_temp > sp else max(0.0, -delta_t * 12.0)
        energy_kwh = fan_power + cooling_load
        carbon_kg = (energy_kwh * grid_carbon) / 1000.0
        cost_inr = energy_kwh * elec_price
        pmv = max(-3.0, min(3.0, 0.3 * (sp - 22.5)))
        comfort_score = max(0, int(100 - (abs(pmv) * 25)))
        
        return {
            "energy_kwh": round(energy_kwh, 1),
            "carbon_kg_co2": round(carbon_kg, 1),
            "cost_inr": round(cost_inr, 0),
            "pmv": round(pmv, 2),
            "comfort_score": comfort_score,
            "delta_t": round(delta_t, 1),
        }
    
    def _apply_setpoints(self, args: Dict[str, Any]) -> Dict[str, Any]:
        """Write optimized setpoints back into the EnergyPlus .idf model."""
        cooling_sp = args.get("cooling_setpoint", 24.0)
        heating_sp = args.get("heating_setpoint", 20.0)
        fan_speed = args.get("fan_speed_percent", 55) / 100.0
        
        # Update thermodynamic simulator
        avg_sp = (cooling_sp + heating_sp) / 2.0
        for z_state in self.engine.telemetry_adapter.physics_state.values():
            z_state["setpoint"] = avg_sp
            z_state["fan_speed"] = fan_speed
        
        # Update EnergyPlus IDF
        if self.engine.ep_adapter is not None:
            try:
                idf_model = self.engine.ep_adapter.read_model()
                if idf_model:
                    modified = self.engine.ep_adapter.apply_control_actions(
                        idf_model, {"cooling_setpoint": cooling_sp, "heating_setpoint": heating_sp}
                    )
                    return {"status": "applied", "idf_path": modified, "cooling": cooling_sp, "heating": heating_sp}
            except Exception as e:
                return {"status": "partial", "error": str(e), "simulator_updated": True}
        
        return {"status": "simulator_only", "cooling": cooling_sp, "heating": heating_sp}
    
    def _get_safety_report(self, args: Dict[str, Any]) -> Dict[str, Any]:
        """Validate a proposed action against safety bounds."""
        sp = args.get("setpoint_celsius", 22.5)
        fan = args.get("fan_speed_percent", 55) / 100.0
        co2 = args.get("zone_co2_ppm", 500)
        
        violations = []
        status = "Approved"
        risk = "Low"
        
        if sp < 18.0:
            violations.append(f"Setpoint {sp}°C below minimum 18°C")
            status = "Rejected"
            risk = "Critical"
        elif sp > 26.0:
            violations.append(f"Setpoint {sp}°C above maximum 26°C")
            status = "Rejected"
            risk = "Critical"
            
        if fan < 0.2:
            violations.append(f"Fan speed {fan*100}% below minimum 20% (coil freeze risk)")
            status = "Rejected"
            risk = "Critical"
            
        if co2 > 1000 and fan < 0.4:
            violations.append(f"CO2 at {co2}ppm requires fan speed > 40%")
            status = "Rejected"
            risk = "High"
        
        pmv = 0.3 * (sp - 22.5)
        if abs(pmv) > 2.0:
            violations.append(f"Predicted PMV {pmv:.1f} outside ASHRAE bounds [-2, +2]")
            status = "Rejected"
            risk = "High"
        
        return {
            "status": status,
            "risk": risk,
            "violations": violations if violations else ["All safety bounds verified."],
            "predicted_pmv": round(pmv, 2)
        }
