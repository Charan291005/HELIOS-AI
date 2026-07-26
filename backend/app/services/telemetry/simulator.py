import math
from typing import Dict, Any
from app.services.telemetry.adapter import ITelemetryAdapter

class ThermodynamicSimulator(ITelemetryAdapter):
    def __init__(self):
        # Simulation clock starts at 8:00 AM
        self.time_seconds = 8 * 3600
        
        # Initial Global State
        self.outdoor_temperature = 22.0
        self.grid_carbon_intensity = 350.0 # gCO2/kWh
        self.electricity_price = 12.0 # ₹/kWh
        self.system_health = "operational"

        # Internal tracking for zones
        # Each zone has physical properties: volume, thermal mass, base internal load
        self.physics_state = {
            "lobby": { "indoor_temp": 24.7, "co2": 600, "occ": 24, "setpoint": 21.7, "fan_speed": 0.75, "mode": "Cooling (75%)" },
            "office_a": { "indoor_temp": 22.2, "co2": 550, "occ": 45, "setpoint": 23.3, "fan_speed": 0.80, "mode": "Cooling (80%)" },
            "conf_1": { "indoor_temp": 20.0, "co2": 400, "occ": 0, "setpoint": 23.9, "fan_speed": 0.60, "mode": "Cooling (60%)" },
            "server_rm": { "indoor_temp": 24.2, "co2": 400, "occ": 0, "setpoint": 17.8, "fan_speed": 0.40, "mode": "Cooling (40%)" },
            "cafe": { "indoor_temp": 22.8, "co2": 850, "occ": 55, "setpoint": 22.5, "fan_speed": 0.40, "mode": "Ventilation (40%)" }
        }

    def _calculate_outdoor_temp(self) -> float:
        # Diurnal curve: lowest at 4am (18°C), highest at 4pm 16:00 (35°C)
        # Using a sine wave with 24h period
        hour = (self.time_seconds / 3600.0) % 24
        # shifted so min is at 4, max is at 16
        # sin(-pi/2) = -1. So at hour=4, (hour-10)/12 * pi = -6/12*pi = -pi/2
        rad = ((hour - 10) / 12.0) * math.pi
        return 26.5 + 8.5 * math.sin(rad)
        
    def _calculate_electricity_price(self, hour: float) -> float:
        # Peak pricing between 14:00 and 19:00
        if 14 <= hour <= 19:
            return 75.0 # ₹75/kWh peak
        return 12.0 # ₹12/kWh off-peak

    def tick(self, time_step_seconds: int = 60) -> None:
        self.time_seconds += time_step_seconds
        hour = (self.time_seconds / 3600.0) % 24
        
        # 1. Update globals
        self.outdoor_temperature = self._calculate_outdoor_temp()
        self.electricity_price = self._calculate_electricity_price(hour)
        # Carbon intensity fluctuates with solar availability (lowest at noon)
        rad_sun = ((hour - 6) / 12.0) * math.pi
        solar_factor = max(0, math.sin(rad_sun))
        self.grid_carbon_intensity = 450.0 - (200.0 * solar_factor)

        # 2. Update zones
        for zone_id, state in self.physics_state.items():
            # Basic thermodynamic Euler integration
            # Change in temp = (Outdoor - Indoor)*U + (HeatGain)*K - (CoolingPower)*C
            
            delta_t = time_step_seconds / 3600.0 # fraction of hour
            
            # Conduction from outside (simplified envelope)
            conduction = (self.outdoor_temperature - state["indoor_temp"]) * 0.05
            
            # Internal heat gain from occupancy
            heat_gain = state["occ"] * 0.015 
            
            # Server room has constant high heat gain
            if zone_id == "server_rm":
                heat_gain = 2.5
                
            # HVAC Cooling/Heating
            # If indoor temp > setpoint, hvac cools it down proportional to fan speed
            cooling_power = 0.0
            if state["indoor_temp"] > state["setpoint"]:
                cooling_power = (state["indoor_temp"] - state["setpoint"]) * state["fan_speed"] * 1.5
            elif state["indoor_temp"] < state["setpoint"]:
                cooling_power = (state["indoor_temp"] - state["setpoint"]) * state["fan_speed"] * 1.0 # Heating
                
            state["indoor_temp"] += (conduction + heat_gain - cooling_power) * delta_t
            
            # CO2 Dynamics: increases by occ, decreases by ventilation (fan speed)
            co2_gen = state["occ"] * 15.0 * delta_t
            co2_vent = (state["co2"] - 400.0) * state["fan_speed"] * 0.5 * delta_t
            state["co2"] = max(400.0, state["co2"] + co2_gen - co2_vent)
            
            # Ensure safe bounds
            state["indoor_temp"] = max(10.0, min(state["indoor_temp"], 45.0))

    def get_global_telemetry(self) -> Dict[str, Any]:
        return {
            "outdoor_temperature": round(self.outdoor_temperature, 1),
            "electricity_price": round(self.electricity_price, 2),
            "grid_carbon_intensity": round(self.grid_carbon_intensity, 1),
            "system_health": self.system_health
        }

    def get_zone_telemetry(self) -> Dict[str, Dict[str, Any]]:
        # Map internal physics state to the frontend's expected schema keys
        # The frontend expects: temp, humidity, pmv, co2, occ, power, eqState, status, lightLevel
        
        telemetry = {}
        for zone_id, state in self.physics_state.items():
            
            indoor_temp = state["indoor_temp"]
            
            # Simple PMV approximation based on temp
            pmv = max(-3.0, min(3.0, (indoor_temp - 22.5) / 2.0))
            
            # Energy usage (power) correlates to fan speed and temperature differential
            power = abs(state["indoor_temp"] - state["setpoint"]) * state["fan_speed"] * 2.5
            
            # Status thresholds
            if pmv < -1.0 or pmv > 1.0 or state["co2"] > 1000:
                status = "warning"
                if state["co2"] > 1500 or pmv < -2.0 or pmv > 2.0:
                    status = "critical"
            else:
                status = "nominal"

            telemetry[zone_id] = {
                "temp": round(indoor_temp, 1),
                "humidity": 45.0, # static for now
                "pmv": round(pmv, 2),
                "co2": int(state["co2"]),
                "occ": int(state["occ"]),
                "power": round(power, 1),
                "eqState": state["mode"],
                "lightLevel": 100.0 if state["occ"] > 0 else 0.0,
                "status": status,
                # Explicit new fields for expanded transparency
                "cooling_setpoint": state["setpoint"],
                "heating_setpoint": state["setpoint"] - 2.0,
                "fan_speed": round(state["fan_speed"], 2)
            }
            
        return telemetry
