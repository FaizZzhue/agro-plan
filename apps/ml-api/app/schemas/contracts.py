from typing import Any, Literal
from pydantic import BaseModel, Field


class HealthData(BaseModel):
    status: str
    service: str
    version: str
    uptimeSeconds: int
    activeModelLoaded: bool
    loadedModelVersion: str | None


class HealthResponse(BaseModel):
    success: Literal[True] = True
    data: HealthData


class ProductionRecordInput(BaseModel):
    recordId: str | None = None
    blockCode: str = Field(min_length=1)
    year: int = Field(ge=1990, le=2100)
    month: int = Field(ge=1, le=12)
    harvestAreaHa: float = Field(gt=0)
    tbsTon: float = Field(ge=0)
    bunchCount: int | None = None
    avgBunchWeightKg: float | None = None
    rainfallMm: float | None = None
    rainDays: int | None = None
    fertilizerKg: float | None = None
    extraFeatures: dict[str, Any] = Field(default_factory=dict)


class AnomalyDetectRequest(BaseModel):
    contamination: float = Field(default=0.08, ge=0.01, le=0.5)
    records: list[ProductionRecordInput]


class AnomalyItem(BaseModel):
    recordId: str
    isAnomaly: bool = True
    anomalyScore: float
    severity: Literal["LOW", "MEDIUM", "HIGH"]
    reasonSummary: str


class AnomalyDetectData(BaseModel):
    isStub: bool = False
    totalEvaluated: int
    totalAnomalies: int
    anomalies: list[AnomalyItem]


class AnomalyDetectResponse(BaseModel):
    success: Literal[True] = True
    data: AnomalyDetectData


class ModelTrainRequest(BaseModel):
    trainRatio: float = Field(default=0.8, ge=0.6, le=0.9)
    targetColumn: str = "tbsTon"
    artifactPrefix: str = "models/stub"
    records: list[ProductionRecordInput]


class SplitSummary(BaseModel):
    trainStartPeriod: str
    trainEndPeriod: str
    testStartPeriod: str
    testEndPeriod: str
    trainRows: int
    testRows: int


class ModelMetrics(BaseModel):
    mae: float
    rmse: float
    mape: float
    r2: float


class TrainedModelSummary(BaseModel):
    versionTag: str
    algorithm: Literal["RANDOM_FOREST", "XGBOOST"]
    artifactPath: str
    metrics: ModelMetrics


class ModelTrainData(BaseModel):
    isStub: bool = False
    split: SplitSummary
    featureColumns: list[str]
    recommendedAlgorithm: Literal["RANDOM_FOREST", "XGBOOST"]
    models: list[TrainedModelSummary]


class ModelTrainResponse(BaseModel):
    success: Literal[True] = True
    data: ModelTrainData


class BlockFeatureInput(BaseModel):
    blockCode: str = Field(min_length=1)
    harvestAreaHa: float = Field(gt=0)
    rainfallMm: float | None = None
    rainDays: int | None = None
    fertilizerKg: float | None = None
    tbsTonLag1: float | None = None
    tbsTonRolling3: float | None = None
    extraFeatures: dict[str, Any] = Field(default_factory=dict)


class PredictExplainRequest(BaseModel):
    modelVersionTag: str = Field(min_length=1)
    artifactPath: str = Field(min_length=1)
    targetYear: int = Field(ge=1990, le=2100)
    targetMonth: int = Field(ge=1, le=12)
    block: BlockFeatureInput


class ShapContributionItem(BaseModel):
    featureName: str
    featureLabel: str
    featureValue: str
    shapValue: float
    impactDirection: Literal["POSITIVE", "NEGATIVE", "NEUTRAL"]
    rank: int
    plainExplanation: str


class PredictExplainData(BaseModel):
    isStub: bool = False
    modelVersionTag: str
    predictedTbsTon: float
    lowerBoundTon: float | None
    upperBoundTon: float | None
    baseValueTon: float
    narrativeSummary: str
    shapContributions: list[ShapContributionItem]


class PredictExplainResponse(BaseModel):
    success: Literal[True] = True
    data: PredictExplainData
