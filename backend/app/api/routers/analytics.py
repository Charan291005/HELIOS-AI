from fastapi import APIRouter, Depends
from typing import List
from app.schemas.analytics import MatrixMetric, AnalyticsCharts, PipelineStage
from app.services.simulation.engine import SimulationEngine, get_engine

router = APIRouter()

@router.get("/matrix", response_model=List[MatrixMetric])
async def get_matrix(engine: SimulationEngine = Depends(get_engine)):
    return engine.matrix_data

@router.get("/charts", response_model=AnalyticsCharts)
async def get_charts(engine: SimulationEngine = Depends(get_engine)):
    return engine.analytics_charts

@router.get("/pipeline", response_model=List[PipelineStage])
async def get_pipeline(engine: SimulationEngine = Depends(get_engine)):
    return engine.analytics_charts["pipelineStages"]
