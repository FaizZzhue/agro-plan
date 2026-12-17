import time
from fastapi import APIRouter, Depends, HTTPException, status
from app.core.config import get_settings
from app.core.security import verify_internal_key
from app.ml.anomaly import detect_production_anomalies
from app.ml.explain import predict_and_explain
from app.ml.storage import resolve_baseline_path
from app.ml.training import train_and_compare_models
from app.schemas.contracts import (
    AnomalyDetectData,
    AnomalyDetectRequest,
    AnomalyDetectResponse,
    HealthData,
    HealthResponse,
    ModelTrainData,
    ModelTrainRequest,
    ModelTrainResponse,
    PredictExplainData,
    PredictExplainRequest,
    PredictExplainResponse,
)

STARTED_AT = time.monotonic()
router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    settings = get_settings()
    uptime = int(time.monotonic() - STARTED_AT)
    baseline_exists = resolve_baseline_path().exists()
    return HealthResponse(
        data=HealthData(
            status="ok",
            service=settings.service_name,
            version=settings.service_version,
            uptimeSeconds=uptime,
            activeModelLoaded=baseline_exists,
            loadedModelVersion="baseline-model" if baseline_exists else None,
        )
    )


@router.post(
    "/anomalies/detect",
    response_model=AnomalyDetectResponse,
    dependencies=[Depends(verify_internal_key)],
)
def detect_anomalies(payload: AnomalyDetectRequest) -> AnomalyDetectResponse:
    if len(payload.records) < 10:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "code": "INSUFFICIENT_DATA",
                "message": "Minimal 10 catatan produksi diperlukan untuk deteksi anomali.",
            },
        )

    raw_records = [item.model_dump() for item in payload.records]
    result = detect_production_anomalies(
        records=raw_records,
        contamination=payload.contamination,
    )
    return AnomalyDetectResponse(data=AnomalyDetectData.model_validate(result))


@router.post(
    "/models/train",
    response_model=ModelTrainResponse,
    dependencies=[Depends(verify_internal_key)],
)
def train_models(payload: ModelTrainRequest) -> ModelTrainResponse:
    if len(payload.records) < 24:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "code": "INSUFFICIENT_TRAINING_DATA",
                "message": "Minimal 24 baris kronologis diperlukan untuk time-based split.",
            },
        )

    raw_records = [item.model_dump() for item in payload.records]
    result = train_and_compare_models(
        records=raw_records,
        train_ratio=payload.trainRatio,
        artifact_prefix=payload.artifactPrefix,
    )
    return ModelTrainResponse(data=ModelTrainData.model_validate(result))


@router.post(
    "/predict-explain",
    response_model=PredictExplainResponse,
    dependencies=[Depends(verify_internal_key)],
)
def predict_explain(payload: PredictExplainRequest) -> PredictExplainResponse:
    try:
        result = predict_and_explain(
            model_version_tag=payload.modelVersionTag,
            artifact_path=payload.artifactPath,
            target_year=payload.targetYear,
            target_month=payload.targetMonth,
            block_payload=payload.block.model_dump(),
        )
    except FileNotFoundError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={
                "code": "NO_ACTIVE_MODEL",
                "message": str(exc),
            },
        ) from exc

    return PredictExplainResponse(data=PredictExplainData.model_validate(result))
