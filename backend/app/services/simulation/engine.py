import random
from typing import Dict, List, Any
from app.schemas.telemetry import ZoneData, Subsystem
from app.schemas.optimization import Cycle, Explanation, Candidate
from app.schemas.events import Event
from app.schemas.analytics import MatrixMetric, AnalyticsCharts

# We will just omit the lucide icons here, since the frontend will handle them,
# or we can pass None.

INITIAL_ZONES = {
  "lobby": {
    "name": "Main Lobby", "id": "lobby", "bounds": { "x": 50, "y": 350, "w": 300, "h": 200 },
    "current": { "temp": 24.7, "humidity": 45, "pmv": 1.2, "co2": 600, "occ": 24, "power": 1.2, "eqState": "Idle", "lightLevel": 100, "status": "warning" },
    "optimized": { "temp": 21.7, "humidity": 45, "pmv": 0.1, "co2": 500, "occ": 24, "power": 8.5, "eqState": "Cooling (75%)", "lightLevel": 80, "status": "nominal", "savings": -1.2 }
  },
  "office_a": {
    "name": "Open Office A", "id": "office_a", "bounds": { "x": 50, "y": 50, "w": 450, "h": 300 },
    "current": { "temp": 22.2, "humidity": 42, "pmv": 0.2, "co2": 550, "occ": 45, "power": 12.2, "eqState": "Cooling (80%)", "lightLevel": 100, "status": "nominal" },
    "optimized": { "temp": 23.3, "humidity": 45, "pmv": 0.5, "co2": 650, "occ": 45, "power": 4.2, "eqState": "Drift Mode", "lightLevel": 60, "status": "nominal", "savings": 3.4 }
  },
  "conf_1": {
    "name": "Conference Rm 1", "id": "conf_1", "bounds": { "x": 500, "y": 50, "w": 250, "h": 150 },
    "current": { "temp": 20.0, "humidity": 35, "pmv": -1.2, "co2": 400, "occ": 0, "power": 5.5, "eqState": "Cooling (60%)", "lightLevel": 100, "status": "warning" },
    "optimized": { "temp": 23.9, "humidity": 40, "pmv": 0.0, "co2": 400, "occ": 0, "power": 0.5, "eqState": "Ventilation Only", "lightLevel": 0, "status": "nominal", "savings": 2.1 }
  },
  "server_rm": {
    "name": "Server Core", "id": "server_rm", "bounds": { "x": 500, "y": 200, "w": 250, "h": 150 },
    "current": { "temp": 24.2, "humidity": 40, "pmv": 1.5, "co2": 400, "occ": 0, "power": 8.0, "eqState": "Cooling (40%)", "lightLevel": 100, "status": "critical" },
    "optimized": { "temp": 17.8, "humidity": 30, "pmv": -1.5, "co2": 400, "occ": 0, "power": 28.5, "eqState": "Max Cooling (100%)", "lightLevel": 0, "status": "nominal", "savings": -8.5 }
  },
  "cafe": {
    "name": "Cafeteria", "id": "cafe", "bounds": { "x": 350, "y": 350, "w": 400, "h": 200 },
    "current": { "temp": 22.8, "humidity": 55, "pmv": 0.5, "co2": 850, "occ": 55, "power": 4.8, "eqState": "Ventilation (40%)", "lightLevel": 100, "status": "nominal" },
    "optimized": { "temp": 22.5, "humidity": 48, "pmv": 0.2, "co2": 550, "occ": 55, "power": 6.2, "eqState": "Ventilation (100%)", "lightLevel": 80, "status": "nominal", "savings": -0.4 }
  }
}

INITIAL_SUBSYSTEMS = [
  { "id": "eplus", "name": "EnergyPlus Core", "icon": None, "status": "operational", "uptime": "99.99%", "latency": 120, "errorRate": 0.01, "lastEvent": "Sim batch complete" },
  { "id": "llm", "name": "LLM Orchestrator", "icon": None, "status": "operational", "uptime": "99.95%", "latency": 850, "errorRate": 0.15, "lastEvent": "Strategy compiled" },
  { "id": "fastapi", "name": "FastAPI Gateway", "icon": None, "status": "operational", "uptime": "99.99%", "latency": 15, "errorRate": 0.00, "lastEvent": "Token validated" },
  { "id": "mcp", "name": "MCP Protocol", "icon": None, "status": "operational", "uptime": "99.99%", "latency": 8, "errorRate": 0.00, "lastEvent": "Tool call invoked" },
  { "id": "sensors", "name": "Sensor Ingress", "icon": None, "status": "degraded", "uptime": "98.50%", "latency": 45, "errorRate": 1.20, "lastEvent": "Packet loss on Node 4" },
  { "id": "pred", "name": "Prediction Engine", "icon": None, "status": "operational", "uptime": "99.90%", "latency": 180, "errorRate": 0.05, "lastEvent": "Forward pass OK" },
  { "id": "safety", "name": "Safety Guardian", "icon": None, "status": "operational", "uptime": "100.0%", "latency": 2, "errorRate": 0.00, "lastEvent": "Bounds check OK" },
  { "id": "dash", "name": "Client Dashboard", "icon": None, "status": "operational", "uptime": "99.99%", "latency": 35, "errorRate": 0.02, "lastEvent": "WSS heartbeat OK" },
]

INITIAL_HISTORY = [
  {
    "id": 248, "timestamp": "Today, 14:02:15", "decision": "Aggressive Pre-cool Zone 4",
    "energy": "-15% Daily Cost", "comfort": "98/100 (Optimal)", "carbon": "-12% Intensity", "confidence": "94.2%", "execTime": "1.2s",
    "status": 'success',
    "reasoning": {
      "problem": "Afternoon heat spike approaching (29.4°C at 2:00 PM).",
      "evidence": "Weather API confirms incoming front. Zone 4 occupancy is currently high.",
      "justification": "Pre-cooling uses cheaper morning energy rates and prevents the HVAC system from struggling during the peak heat later today."
    }
  },
  {
    "id": 247, "timestamp": "Today, 10:15:00", "decision": "Baseline Drift",
    "energy": "Neutral", "comfort": "95/100 (Optimal)", "carbon": "Neutral", "confidence": "98.5%", "execTime": "0.8s",
    "status": 'success',
    "reasoning": {
      "problem": "Standard morning operational check.",
      "evidence": "All zones within -17.2°C of setpoint. Grid pricing is stable.",
      "justification": "No active intervention required. Drifting along the baseline curve is the most efficient action."
    }
  },
  {
    "id": 246, "timestamp": "Today, 08:30:22", "decision": "Max Load Shedding",
    "energy": "-35% Demand", "comfort": "82/100 (Sub-optimal)", "carbon": "-40% Intensity", "confidence": "89.1%", "execTime": "2.1s",
    "status": 'warning',
    "reasoning": {
      "problem": "Critical grid pricing spike detected.",
      "evidence": "Utility signal indicates ₹71/kWh peak pricing event for next 2 hours.",
      "justification": "Sacrificing -16.7°C of comfort across non-essential zones prevents severe demand charges. Safety bounds check passed."
    }
  },
  {
    "id": 245, "timestamp": "Yesterday, 18:45:10", "decision": "Ventilation Only (Zone 2)",
    "energy": "-8% Daily Cost", "comfort": "99/100 (Optimal)", "carbon": "-5% Intensity", "confidence": "96.4%", "execTime": "1.0s",
    "status": 'success',
    "reasoning": {
      "problem": "Elevated CO2 detected in Zone 2.",
      "evidence": "Sensor reads 1100ppm (Threshold is 1000ppm). Zone temp is 22.2°C.",
      "justification": "Opening outside air dampers increases ventilation to clear CO2 without requiring mechanical cooling, preserving energy."
    }
  },
  {
    "id": 244, "timestamp": "Yesterday, 14:20:05", "decision": "Action Rejected by Guardian",
    "energy": "N/A", "comfort": "N/A", "carbon": "N/A", "confidence": "45.0%", "execTime": "0.3s",
    "status": 'rejected',
    "reasoning": {
      "problem": "AI generated an aggressive setpoint reduction to 16.7°C to combat severe heat.",
      "evidence": "Predicted tenant comfort score dropped to 45/100.",
      "justification": "Safety Validator blocked the action due to violation of the absolute hard-bound limit (Min Setpoint: 20°C). Defaulted to Baseline."
    }
  }
]

INITIAL_EVENTS = [
  { "id": 1, "type": 'warning', "msg": 'Predicted Demand Charge at 8:14 am (33 hours away)', "source": 'Priority Level · Optimate · Links', "time": '10h ago', "icon": None, "color": 'text-amber-400', "bg": 'bg-amber-400/10 border-amber-400/20' },
  { "id": 2, "type": 'error', "msg": 'Demand Charge avoiding failure: tier 3 limits exceeded', "source": 'Optimate · Links', "time": '10h ago', "icon": None, "color": 'text-rose-400', "bg": 'bg-rose-400/10 border-rose-400/20' },
  { "id": 3, "type": 'info', "msg": 'Predicted Demand Charge larger than 12 min threshold', "source": 'Optimate · Links', "time": '11h ago', "icon": None, "color": 'text-sky-400', "bg": 'bg-sky-400/10 border-sky-400/20' },
  { "id": 4, "type": 'info', "msg": 'Predicted Demand Charge Avoidance initialized (136 min)', "source": 'Optimate · Links', "time": '12m ago', "icon": None, "color": 'text-sky-400', "bg": 'bg-sky-400/10 border-sky-400/20' },
  { "id": 5, "type": 'system', "msg": 'Autonomous energy connectivity stabilized', "source": 'Optimate · Links', "time": '16h ago', "icon": None, "color": 'text-slate-400', "bg": 'bg-slate-700/30 border-slate-600/30' },
]

EXPLANATION = {
  "problem": "Afternoon heat spike approaching",
  "evidence": "Weather forecast indicates 29.4°C at 2:00 PM. Zone 4 occupancy is currently high.",
  "reasoning": "Pre-cooling the building now uses cheaper morning energy rates and prevents the HVAC system from struggling during the peak heat later today.",
  "alternatives": [
    { "name": "Max Load Shedding", "reason": "Rejected because it would violate comfort limits (tenant temperature would exceed 24.4°C)." },
    { "name": "Do Nothing (Baseline)", "reason": "Rejected because it would incur ₹10,624 in peak demand charges." }
  ],
  "decision": "Aggressively pre-cool Zone 4 to 20°C until 1:00 PM, then float the temperature.",
  "confidence": "94.2%",
  "energy": "-15% Daily Cost",
  "comfort": "98/100 (Optimal)",
  "carbon": "-12% Intensity"
}

CANDIDATES = [
  { "id": "A", "name": "Aggressive Pre-cooling", "setpoint": "20.5°C", "fanSpeed": "85%", "vent": "20%", "energy": "+15%", "comfort": "98/100", "carbon": "+5%", "confidence": "94%", "safety": "Pass", "selected": False },
  { "id": "B", "name": "Dynamic Load Shedding", "setpoint": "24.0°C", "fanSpeed": "40%", "vent": "10%", "energy": "-20%", "comfort": "82/100", "carbon": "-25%", "confidence": "98%", "safety": "Warning", "selected": False },
  { "id": "C", "name": "Optimized Baseline Drift", "setpoint": "22.5°C", "fanSpeed": "55%", "vent": "15%", "energy": "-8%", "comfort": "94/100", "carbon": "-12%", "confidence": "96%", "safety": "Pass", "selected": True }
]

MATRIX_DATA = [
  { "metric": "Energy Consumption (kWh)", "baseline": 142500, "helios": 110500, "diff": -32000, "pct": -22.4, "goodIsNegative": True },
  { "metric": "Comfort Score (0-100)", "baseline": 82.5, "helios": 96.2, "diff": 13.7, "pct": 16.6, "goodIsNegative": False },
  { "metric": "Carbon Emissions (Tons)", "baseline": 64.2, "helios": 46.0, "diff": -18.2, "pct": -28.3, "goodIsNegative": True },
  { "metric": "Electricity Cost (₹)", "baseline": 2033500, "helios": 1324680, "diff": -708820, "pct": -34.8, "goodIsNegative": True },
  { "metric": "HVAC Runtime (Hours)", "baseline": 720, "helios": 580, "diff": -140, "pct": -19.4, "goodIsNegative": True },
  { "metric": "Peak Demand (kW)", "baseline": 1250, "helios": 890, "diff": -360, "pct": -28.8, "goodIsNegative": True },
  { "metric": "PMV (Average)", "baseline": 1.4, "helios": 0.2, "diff": -1.2, "pct": -85.7, "goodIsNegative": True }, 
  { "metric": "Occupancy (Pax-Hours)", "baseline": 45000, "helios": 45000, "diff": 0, "pct": 0.0, "goodIsNegative": False },
  { "metric": "Prediction Accuracy (%)", "baseline": 65.0, "helios": 94.5, "diff": 29.5, "pct": 45.3, "goodIsNegative": False },
]

ANALYTICS_CHARTS = {
    "energyData": [
        { "time": '04:00', "actual": 400, "baseline": 500, "forecast": 450 },
        { "time": '06:00', "actual": 600, "baseline": 700, "forecast": 650 },
        { "time": '08:00', "actual": 800, "baseline": 900, "forecast": 850 },
        { "time": '10:00', "actual": 1100, "baseline": 1250, "forecast": 1180 },
        { "time": '12:00', "actual": 1200, "baseline": 1300, "forecast": 1150 },
        { "time": '14:00', "actual": 900, "baseline": 1100, "forecast": 950 },
        { "time": '16:00', "actual": 700, "baseline": 800, "forecast": 750 },
        { "time": '18:00', "actual": 500, "baseline": 550, "forecast": 500 },
    ],
    "barData": [
        { "month": 'Jan', "value": 500 }, { "month": 'Feb', "value": 700 }, { "month": 'Mar', "value": 950 },
        { "month": 'Apr', "value": 1300 }, { "month": 'May', "value": 1600 }, { "month": 'Jun', "value": 950 },
    ],
    "sparklineData": [
        { "val": 10 }, { "val": 12 }, { "val": 11 }, { "val": 14 }, { "val": 18 }, 
        { "val": 15 }, { "val": 17 }, { "val": 19 }, { "val": 21 }, { "val": 20 }, 
        { "val": 24 }, { "val": 22 }
    ],
    "trendData": [
        { "day": '1', "savings": 120 }, { "day": '2', "savings": 135 }, { "day": '3', "savings": 110 },
        { "day": '4', "savings": 180 }, { "day": '5', "savings": 210 }, { "day": '6', "savings": 190 },
        { "day": '7', "savings": 240 }, { "day": '8', "savings": 230 }, { "day": '9', "savings": 280 },
        { "day": '10', "savings": 310 }, { "day": '11', "savings": 290 }, { "day": '12', "savings": 350 },
        { "day": '13', "savings": 380 }, { "day": '14', "savings": 340 }, { "day": '15', "savings": 410 },
    ],
    "pipelineStages": [
        { "id": 'sensors', "label": 'Read Sensors' },
        { "id": 'context', "label": 'Generate Context' },
        { "id": 'planning', "label": 'LLM Planning' },
        { "id": 'prediction', "label": 'Prediction' },
        { "id": 'safety', "label": 'Safety' },
        { "id": 'execution', "label": 'Execution' },
        { "id": 'feedback', "label": 'Feedback' }
    ]
}

from app.services.telemetry.simulator import ThermodynamicSimulator
from app.services.simulation.energyplus_adapter import EnergyPlusAdapter
import os

class SimulationEngine:
    def __init__(self):
        self.telemetry_adapter = ThermodynamicSimulator()
        
        # Configure EnergyPlus Adapter (as required for the project submission)
        # __file__ is backend/app/services/simulation/engine.py
        # Go up 5 levels: engine.py -> simulation -> services -> app -> backend -> PROJECT_ROOT
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))))
        idf_path = os.path.join(base_dir, "energyplus_models", "baseline.idf")
        epw_path = os.path.join(base_dir, "energyplus_models", "weather.epw")
        
        try:
            self.ep_adapter = EnergyPlusAdapter(idf_path=idf_path, epw_path=epw_path)
            # The simulator continues to run fast for UI updates, 
            # while ep_adapter provides the real EnergyPlus execution pipeline.
        except Exception as e:
            print(f"EnergyPlus configuration warning: {e}")
            self.ep_adapter = None
            
        self.zones = INITIAL_ZONES
        self.subsystems = INITIAL_SUBSYSTEMS
        self.history = INITIAL_HISTORY
        self.events = INITIAL_EVENTS
        self.explanation = EXPLANATION
        self.candidates = CANDIDATES
        self.matrix_data = MATRIX_DATA
        self.analytics_charts = ANALYTICS_CHARTS
        
    def tick(self):
        """Advance the simulation state."""
        # Tick thermodynamics (e.g. 1 minute per tick)
        self.telemetry_adapter.tick(60)
        live_zones = self.telemetry_adapter.get_zone_telemetry()
        
        # Tick zones
        for zone_id, z in self.zones.items():
            if zone_id in live_zones:
                # Update current state from physics engine
                z["current"].update(live_zones[zone_id])
            
        # Tick subsystems
        for sub in self.subsystems:
            sub["latency"] = max(1, sub["latency"] + (random.randint(0, 10) - 5))

engine = SimulationEngine()

def get_engine() -> SimulationEngine:
    return engine
