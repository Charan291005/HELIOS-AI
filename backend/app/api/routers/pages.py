from fastapi import APIRouter, Depends, BackgroundTasks
from typing import Dict, Any, List
from app.services.simulation.engine import SimulationEngine, get_engine
from app.services.optimization.pipeline import OptimizationPipeline, get_pipeline
import asyncio

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard(engine: SimulationEngine = Depends(get_engine)):
    """Data for the main Dashboard page"""
    return {
        "zones": engine.zones,
        "subsystems": engine.subsystems,
        "history": engine.history,
        "events": engine.events,
        "energyData": engine.analytics_charts["energyData"],
        "barData": engine.analytics_charts["barData"],
        "trendData": engine.analytics_charts["trendData"],
        "pipelineStages": engine.analytics_charts["pipelineStages"],
        "sparklineData": engine.analytics_charts["sparklineData"]
    }

@router.get("/decision-center")
async def get_decision_center(engine: SimulationEngine = Depends(get_engine)):
    """Data for the Decision Center page"""
    return {
        "candidates": engine.candidates,
        "telemetry": engine.telemetry_adapter.get_global_telemetry(), # Global context
        "pipelineStages": engine.analytics_charts["pipelineStages"],
        "logs": [] # Can be populated real-time during execution if needed
    }

@router.get("/digital-twin")
async def get_digital_twin(engine: SimulationEngine = Depends(get_engine)):
    """Data for the Digital Twin page"""
    return {
        "zones": engine.zones
    }

@router.get("/analytics")
async def get_analytics(engine: SimulationEngine = Depends(get_engine)):
    """Data for the Analytics page"""
    return {
        "matrixData": engine.matrix_data,
        "energyData": engine.analytics_charts["energyData"],
        "barData": engine.analytics_charts["barData"],
        "trendData": engine.analytics_charts["trendData"]
    }

@router.get("/history")
async def get_history(engine: SimulationEngine = Depends(get_engine)):
    """Data for the Optimization History page"""
    return {
        "history": engine.history
    }

@router.get("/system-health")
async def get_system_health(engine: SimulationEngine = Depends(get_engine)):
    """Data for the System Health page"""
    return {
        "subsystems": engine.subsystems,
        "events": engine.events
    }

@router.get("/explainability")
async def get_explainability(engine: SimulationEngine = Depends(get_engine)):
    """Data for the AI Explainability page"""
    return {
        "explanation": engine.explanation
    }

@router.post("/optimize")
async def run_optimization(pipeline: OptimizationPipeline = Depends(get_pipeline)):
    """Triggers the Optimization Pipeline"""
    cycle = await pipeline.run_cycle()
    return cycle

@router.get("/demo-mode")
async def get_demo_mode(engine: SimulationEngine = Depends(get_engine)):
    """Demo mode state or config"""
    return {
        "status": "Demo Mode Active",
        "clock_seconds": engine.telemetry_adapter.time_seconds
    }
