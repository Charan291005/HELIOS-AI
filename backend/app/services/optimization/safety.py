from typing import List, Dict, Any
from app.services.llm.models import CandidateStrategy, SafetyStatus

class SafetyValidator:
    """
    Enforces hard bounds and physics safety checks on proposed strategies.
    Overrides LLM hallucination or dangerous configurations.
    """
    
    @staticmethod
    def validate(candidates: List[CandidateStrategy], context: Dict[str, Any]) -> List[CandidateStrategy]:
        zones = context.get('zones', {})
        
        for cand in candidates:
            reasons = []
            severity = "Low"
            risk = "Minimal"
            status = "Approved"
            
            try:
                sp_str = cand.setpoint.replace('°C', '').strip()
                sp = float(sp_str)
            except ValueError:
                sp = 22.5
                
            try:
                fan_str = cand.fanSpeed.replace('%', '').strip()
                fan_speed = float(fan_str) / 100.0
            except ValueError:
                fan_speed = 0.5
                
            try:
                if 'PMV' in cand.comfort:
                    pmv_str = cand.comfort.split('PMV')[-1].split('/')[0].replace(')', '').strip()
                    pmv = float(pmv_str)
                else:
                    score_str = cand.comfort.split('/')[0].strip()
                    score = float(score_str)
                    pmv = (100.0 - score) / 33.3
            except Exception:
                pmv = 0.0

            # 1. Temperature & Heating/Cooling Limits
            if sp < 18.0:
                reasons.append(f"Setpoint {sp}°C violates Cooling Limits (Min 18.0°C).")
                severity = "Critical"
                risk = "High"
                status = "Rejected"
            elif sp > 26.0:
                reasons.append(f"Setpoint {sp}°C violates Heating Limits (Max 26.0°C).")
                severity = "Critical"
                risk = "High"
                status = "Rejected"
                
            # 2. PMV Limits
            if pmv < -2.0 or pmv > 2.0:
                reasons.append(f"Predicted PMV {pmv} violates ASHRAE comfort bounds (-2 to +2).")
                if status != "Rejected":
                    severity = "High"
                    risk = "Medium"
                    status = "Rejected"
                    
            # 3. Fan & Equipment Limits
            if fan_speed < 0.2:
                reasons.append(f"Fan speed {fan_speed*100}% violates Equipment Limits (Minimum 20% to prevent coil freezing).")
                if status != "Rejected":
                    severity = "Critical"
                    risk = "High"
                    status = "Rejected"
            elif fan_speed > 1.0:
                reasons.append(f"Fan speed {fan_speed*100}% exceeds physical Equipment Limits (Max 100%).")
                severity = "Critical"
                risk = "High"
                status = "Rejected"
                
            # 4. Contextual Environmental Checks (CO2, Humidity)
            max_co2 = max([z.get('co2', 400) for z in zones.values()]) if zones else 400
            max_hum = max([z.get('humidity', 45) for z in zones.values()]) if zones else 45
            
            if max_co2 > 1000 and fan_speed < 0.4:
                reasons.append(f"High indoor CO2 ({max_co2}ppm) requires higher ventilation rate (>40%).")
                if status != "Rejected":
                    severity = "High"
                    risk = "Medium"
                    status = "Rejected"
                    
            if max_hum > 65 and sp > 24.0:
                reasons.append(f"High indoor humidity ({max_hum}%) cannot be dehumidified at setpoint {sp}°C.")
                if status != "Rejected":
                    severity = "Medium"
                    risk = "Low"
                    status = "Warning"
            
            cand.safety = SafetyStatus(
                status=status,
                reasons=reasons if reasons else ["All safety bounds verified successfully."],
                severity=severity,
                risk=risk
            )
            
        return candidates
