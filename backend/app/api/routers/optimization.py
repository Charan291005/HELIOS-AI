from fastapi import APIRouter, Depends
from typing import List, Dict, Any
from app.schemas.optimization import Cycle, Explanation, Candidate
from app.services.simulation.engine import SimulationEngine, get_engine
from app.services.optimization.pipeline import OptimizationPipeline, get_pipeline

router = APIRouter()

@router.get("/history", response_model=List[Cycle])
async def get_history(engine: SimulationEngine = Depends(get_engine)):
    return engine.history

@router.get("/explanation")
async def get_explanation(engine: SimulationEngine = Depends(get_engine)):
    return {
        "explanation": engine.explanation,
        "candidates": engine.candidates
    }
    
@router.post("/run_cycle", response_model=Cycle)
async def run_optimization_cycle(pipeline: OptimizationPipeline = Depends(get_pipeline)):
    """Triggers the full autonomous optimization pipeline (LLM -> Pred -> Safety -> Decision)"""
    cycle = await pipeline.run_cycle()
    return cycle
