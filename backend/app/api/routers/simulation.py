from fastapi import APIRouter, Depends
from app.services.simulation.engine import SimulationEngine, get_engine

router = APIRouter()

@router.post("/tick")
async def tick_simulation(engine: SimulationEngine = Depends(get_engine)):
    engine.tick()
    return {"status": "ok"}
