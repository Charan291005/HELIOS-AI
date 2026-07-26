from fastapi import APIRouter, Depends
from typing import Dict, List
from app.schemas.telemetry import ZoneData, Subsystem, GlobalTelemetry
from app.services.simulation.engine import SimulationEngine, get_engine

router = APIRouter()

@router.get("/zones", response_model=Dict[str, ZoneData])
async def get_zones(engine: SimulationEngine = Depends(get_engine)):
    return engine.zones

@router.get("/subsystems", response_model=List[Subsystem])
async def get_subsystems(engine: SimulationEngine = Depends(get_engine)):
    return engine.subsystems

@router.get("/global", response_model=GlobalTelemetry)
async def get_global(engine: SimulationEngine = Depends(get_engine)):
    return engine.telemetry_adapter.get_global_telemetry()
