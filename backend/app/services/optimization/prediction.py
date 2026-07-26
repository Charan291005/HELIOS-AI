import math
from typing import List, Dict, Any
from app.services.llm.models import CandidateStrategy

class PredictionEngine:
    """
    Simulates a surrogate AI model that runs a forward-pass prediction 
    on the thermodynamic outcomes of the LLM candidates based on engineering heuristics.
    """
    
    @staticmethod
    def predict(candidates: List[CandidateStrategy], context: Dict[str, Any]) -> List[CandidateStrategy]:
        # Extract global variables
        global_ctx = context.get('global', {})
        outdoor_temp = global_ctx.get('outdoor_temperature', 28.0)
        grid_carbon = global_ctx.get('grid_carbon_intensity', 350.0) # gCO2/kWh
        elec_price = global_ctx.get('electricity_price', 12.0) # INR/kWh
        
        for cand in candidates:
            # Parse Setpoint
            try:
                sp_str = cand.setpoint.replace('°C', '').strip()
                sp = float(sp_str)
            except ValueError:
                sp = 22.5
                
            # Parse Fan Speed
            try:
                fan_str = cand.fanSpeed.replace('%', '').strip()
                fan_speed = float(fan_str) / 100.0
            except ValueError:
                fan_speed = 0.5
                
            # 1. Thermal Dynamics (Delta T)
            delta_t = outdoor_temp - sp
            
            # 2. Energy Usage (kWh)
            # Baseline consumption + (load * delta_t * fan_efficiency)
            base_hvac_load = 50.0 # kW
            fan_power = base_hvac_load * (fan_speed ** 2.5) # Affinity laws approximation
            cooling_load = max(0.0, delta_t * 15.0) if outdoor_temp > sp else max(0.0, -delta_t * 12.0)
            energy_usage_kwh = fan_power + cooling_load
            
            # 3. Peak Demand (kW)
            peak_demand_kw = energy_usage_kwh * 1.2 
            
            # 4. Carbon Emissions (kg CO2)
            carbon_emissions = (energy_usage_kwh * grid_carbon) / 1000.0
            
            # 5. Electricity Cost (INR)
            electricity_cost = energy_usage_kwh * elec_price
            
            # 6. PMV (Predicted Mean Vote) & Comfort
            # Simplified Fanger PMV calculation (neutral temp around 22.5 C)
            pmv = 0.3 * (sp - 22.5)
            pmv = max(-3.0, min(3.0, pmv))
            
            # Comfort Score (100 is ideal PMV=0)
            comfort_score = max(0, int(100 - (abs(pmv) * 25)))
            
            # 7. Confidence Score
            # Models have lower confidence in extreme delta_T or extreme setpoints
            deviation_from_norm = abs(sp - 22.5)
            confidence = max(50.0, 99.0 - (deviation_from_norm * 3.5))
            
            # Format outputs onto candidate
            cand.energy = f"{energy_usage_kwh:.1f} kWh (-₹{electricity_cost:.0f})"
            cand.carbon = f"{carbon_emissions:.1f} kgCO2"
            cand.comfort = f"{comfort_score}/100 (PMV {pmv:.1f})"
            cand.confidence = f"{confidence:.1f}%"
            
        return candidates
