from pydantic import BaseModel
from typing import Dict, Any, Optional

class Bounds(BaseModel):
    x: float
    y: float
    w: float
    h: float

class GlobalTelemetry(BaseModel):
    outdoor_temperature: float
    electricity_price: float
    grid_carbon_intensity: float
    system_health: str

class ZoneState(BaseModel):
    temp: float
    humidity: float
    pmv: float
    co2: float
    occ: float
    power: float
    eqState: str
    lightLevel: float
    status: str
    cooling_setpoint: Optional[float] = None
    heating_setpoint: Optional[float] = None
    fan_speed: Optional[float] = None

class OptimizedZoneState(ZoneState):
    savings: float

class ZoneData(BaseModel):
    name: str
    id: str
    current: ZoneState
    optimized: OptimizedZoneState
    bounds: Bounds

class Subsystem(BaseModel):
    id: str
    name: str
    icon: Any  # In the frontend this is a Lucide icon. In the backend we'll return a string representation if needed, or just exclude it. We'll type as Any and let it be omitted or passed as a string.
    status: str
    uptime: str
    latency: float
    errorRate: float
    lastEvent: str
