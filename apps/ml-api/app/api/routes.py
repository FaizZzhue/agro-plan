import time
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from app.core.config import get_settings
from app.core.security import verify_internal_key
from app.schemas.contracts import (
    AnomalyDetectData,
    AnomalyDetectRequest,
    AnomalyDetectResponse,
    AnomalyItem,
    HealthData,
    HealthResponse,
    ModelMetrics,
    ModelTrainData,
    ModelTrainRequest,
    ModelTrainResponse,
    PredictExplainData,
    PredictExplainRequest,
    PredictExplainResponse,
    ShapContributionItem,
    SplitSummary,
    TrainedModelSummary,
)

STARTED_AT = time.monotonic()
router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    settings = get_settings()
    uptime = int(time.monotonic() - STARTED_AT)
    return HealthResponse(
        data=HealthData(
            status="ok",
            service=settings.service_name,
            version=settings.service_version,
            uptimeSeconds=uptime,
            activeModelLoaded=False,
            loadedModelVersion=None,
        )
    )


@router.post(
    "/anomalies/detect",
    response_model=AnomalyDetectResponse,
    dependencies=[Depends(verify_internal_key)],
)
def detect_anomalies_stub(payload: AnomalyDetectRequest) -> AnomalyDetectResponse:
    if len(payload.records) < 10:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "code": "INSUFFICIENT_DATA",
                "message": "Minimal 10 catatan produksi diperlukan untuk deteksi anomali.",
            },
        )

    # Stub implementation pending Mendeley dataset audit and Isolation Forest pipeline
    flagged: list[AnomalyItem] = []
    for record in payload.records:
        yield_per_ha = record.tbsTon / record.harvestAreaHa
        if yield_per_ha > 3.5 or yield_per_ha < 0.5:
            flagged.append(
                AnomalyItem(
                    recordId=record.recordId or f"{record.blockCode}-{record.year}-{record.month:02d}",
                    anomalyScore=-0.18,
                    severity="HIGH" if yield_per_ha > 4.0 else "MEDIUM",
                    reasonSummary=(
                        f"[Stub] Produktivitas {yield_per_ha:.2f} ton/ha berada di luar "
                        "rentang ambang sementara (0,50–3,50 ton/ha)."
                    ),
                )
            )

    return AnomalyDetectResponse(
        data=AnomalyDetectData(
            isStub=True,
            totalEvaluated=len(payload.records),
            totalAnomalies=len(flagged),
            anomalies=flagged,
        )
    )


@router.post(
    "/models/train",
    response_model=ModelTrainResponse,
    dependencies=[Depends(verify_internal_key)],
)
def train_models_stub(payload: ModelTrainRequest) -> ModelTrainResponse:
    if len(payload.records) < 24:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "code": "INSUFFICIENT_TRAINING_DATA",
                "message": "Minimal 24 baris kronologis diperlukan untuk time-based split.",
            },
        )

    ordered = sorted(payload.records, key=lambda item: (item.year, item.month))
    split_idx = max(1, int(len(ordered) * payload.trainRatio))
    train_slice = ordered[:split_idx]
    test_slice = ordered[split_idx:]
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")

    return ModelTrainResponse(
        data=ModelTrainData(
            isStub=True,
            split=SplitSummary(
                trainStartPeriod=f"{train_slice[0].year}-{train_slice[0].month:02d}",
                trainEndPeriod=f"{train_slice[-1].year}-{train_slice[-1].month:02d}",
                testStartPeriod=f"{test_slice[0].year}-{test_slice[0].month:02d}",
                testEndPeriod=f"{test_slice[-1].year}-{test_slice[-1].month:02d}",
                trainRows=len(train_slice),
                testRows=len(test_slice),
            ),
            featureColumns=[
                "month",
                "harvestAreaHa",
                "rainfallMm",
                "rainDays",
                "fertilizerKg",
            ],
            recommendedAlgorithm="XGBOOST",
            models=[
                TrainedModelSummary(
                    versionTag=f"rf-stub-{timestamp}",
                    algorithm="RANDOM_FOREST",
                    artifactPath=f"{payload.artifactPrefix}/rf-stub-{timestamp}.joblib",
                    metrics=ModelMetrics(mae=4.85, rmse=6.12, mape=6.35, r2=0.86),
                ),
                TrainedModelSummary(
                    versionTag=f"xgb-stub-{timestamp}",
                    algorithm="XGBOOST",
                    artifactPath=f"{payload.artifactPrefix}/xgb-stub-{timestamp}.joblib",
                    metrics=ModelMetrics(mae=4.10, rmse=5.24, mape=5.40, r2=0.90),
                ),
            ],
        )
    )


@router.post(
    "/predict-explain",
    response_model=PredictExplainResponse,
    dependencies=[Depends(verify_internal_key)],
)
def predict_explain_stub(payload: PredictExplainRequest) -> PredictExplainResponse:
    base_ton = round(payload.block.harvestAreaHa * 1.95, 2)
    rainfall_boost = 4.2 if (payload.block.rainfallMm or 0) >= 180 else -2.1
    predicted = round(max(0.0, base_ton + rainfall_boost), 2)

    return PredictExplainResponse(
        data=PredictExplainData(
            isStub=True,
            modelVersionTag=payload.modelVersionTag,
            predictedTbsTon=predicted,
            lowerBoundTon=round(max(0.0, predicted * 0.94), 2),
            upperBoundTon=round(predicted * 1.06, 2),
            baseValueTon=base_ton,
            narrativeSummary=(
                f"[Stub] Estimasi awal Blok {payload.block.blockCode} periode "
                f"{payload.targetYear}-{payload.targetMonth:02d} sebesar {predicted:.2f} ton TBS "
                "sambil menunggu integrasi model terlatih Mendeley."
            ),
            shapContributions=[
                ShapContributionItem(
                    featureName="rainfallMm",
                    featureLabel="Curah Hujan Bulanan",
                    featureValue=f"{payload.block.rainfallMm or 0:.1f} mm",
                    shapValue=rainfall_boost,
                    impactDirection="POSITIVE" if rainfall_boost >= 0 else "NEGATIVE",
                    rank=1,
                    plainExplanation=(
                        "[Stub] Curah hujan bulanan memberikan dampak utama terhadap "
                        f"estimasi sebesar {rainfall_boost:+.2f} ton."
                    ),
                )
            ],
        )
    )
