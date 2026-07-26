from fastapi import APIRouter, Depends
from typing import List
from app.schemas.events import Event
from app.services.simulation.engine import SimulationEngine, get_engine

router = APIRouter()

@router.get("/", response_model=List[Event])
async def get_events(engine: SimulationEngine = Depends(get_engine)):
    return engine.events
