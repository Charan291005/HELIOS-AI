from pydantic import BaseModel
from typing import List, Any

class MatrixMetric(BaseModel):
    metric: str
    baseline: float
    helios: float
    diff: float
    pct: float
    goodIsNegative: bool

class EnergyDataPoint(BaseModel):
    time: str
    actual: float
    baseline: float
    forecast: float

class BarDataPoint(BaseModel):
    month: str
    value: float

class SparklinePoint(BaseModel):
    val: float

class TrendPoint(BaseModel):
    day: str
    savings: float

class PipelineStage(BaseModel):
    id: str
    label: str

class AnalyticsCharts(BaseModel):
    energyData: List[EnergyDataPoint]
    barData: List[BarDataPoint]
    sparklineData: List[SparklinePoint]
    trendData: List[TrendPoint]
    pipelineStages: List[PipelineStage]
