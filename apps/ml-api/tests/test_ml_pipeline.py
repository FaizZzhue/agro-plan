"""End-to-end verification tests for AgroPlan ML API using calibrated demo data."""

from __future__ import annotations

import os
from pathlib import Path
import pandas as pd
from fastapi.testclient import TestClient

os.environ["ML_API_INTERNAL_KEY"] = "agroplan-pytest-internal-key"

from app.core.config import get_settings  # noqa: E402
from app.main import app  # noqa: E402

get_settings.cache_clear()

REPO_ROOT = Path(__file__).resolve().parents[3]
DEMO_CSV = REPO_ROOT / "sample-data" / "demo_agroplan_20blok_36bulan.csv"
HEADERS = {"X-Internal-Key": "agroplan-pytest-internal-key"}
client = TestClient(app)


def _load_demo_records(exclude_extremes: bool = False) -> list[dict[str, object]]:
    df = pd.read_csv(DEMO_CSV)
    if exclude_extremes:
        yield_per_ha = df["tbs_ton"] / df["harvest_area_ha"]
        df = df[(yield_per_ha >= 0.35) & (yield_per_ha <= 4.5)].reset_index(drop=True)

    return [
        {
            "recordId": f"row-{idx}",
            "blockCode": str(row["block_code"]),
            "year": int(row["year"]),
            "month": int(row["month"]),
            "harvestAreaHa": float(row["harvest_area_ha"]),
            "tbsTon": float(row["tbs_ton"]),
            "bunchCount": int(row["bunch_count"]),
            "avgBunchWeightKg": float(row["avg_bunch_weight_kg"]),
            "rainfallMm": float(row["rainfall_mm"]),
            "rainDays": int(row["rain_days"]),
            "fertilizerKg": float(row["fertilizer_kg"]),
            "extraFeatures": {"palmAgeYears": float(row["palm_age_years"])},
        }
        for idx, row in df.iterrows()
    ]


def test_health_is_public() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["data"]["status"] == "ok"


def test_internal_key_required() -> None:
    response = client.post("/anomalies/detect", json={"records": []})
    assert response.status_code == 401
    assert response.json()["error"]["code"] == "INVALID_INTERNAL_KEY"


def test_anomaly_detection_catches_injected_anomalies() -> None:
    records = _load_demo_records(exclude_extremes=False)
    response = client.post(
        "/anomalies/detect",
        headers=HEADERS,
        json={"contamination": 0.03, "records": records},
    )
    assert response.status_code == 200, response.text
    data = response.json()["data"]
    assert data["isStub"] is False
    assert data["totalEvaluated"] == 720
    flagged_ids = {item["recordId"] for item in data["anomalies"]}
    injected_ids = {"row-45", "row-128", "row-214", "row-310", "row-422", "row-555", "row-660"}
    assert injected_ids.issubset(flagged_ids), f"Missed injected anomalies: {injected_ids - flagged_ids}"


def test_train_and_predict_explain_pipeline() -> None:
    clean_records = _load_demo_records(exclude_extremes=True)
    train_resp = client.post(
        "/models/train",
        headers=HEADERS,
        json={
            "trainRatio": 0.8,
            "artifactPrefix": "tests/run",
            "records": clean_records,
        },
    )
    assert train_resp.status_code == 200, train_resp.text
    train_data = train_resp.json()["data"]
    assert train_data["isStub"] is False
    assert len(train_data["models"]) == 2
    assert train_data["split"]["trainEndPeriod"] < train_data["split"]["testStartPeriod"]

    best_model = next(
        m for m in train_data["models"] if m["algorithm"] == train_data["recommendedAlgorithm"]
    )
    assert best_model["metrics"]["r2"] > 0.75

    pred_resp = client.post(
        "/predict-explain",
        headers=HEADERS,
        json={
            "modelVersionTag": best_model["versionTag"],
            "artifactPath": best_model["artifactPath"],
            "targetYear": 2026,
            "targetMonth": 1,
            "block": {
                "blockCode": "AFD1-B01",
                "harvestAreaHa": 42.5,
                "rainfallMm": 235.0,
                "rainDays": 15,
                "fertilizerKg": 4250.0,
                "tbsTonLag1": 89.5,
                "tbsTonRolling3": 86.2,
                "extraFeatures": {"palmAgeYears": 11},
            },
        },
    )
    assert pred_resp.status_code == 200, pred_resp.text
    pred_data = pred_resp.json()["data"]
    assert pred_data["isStub"] is False
    assert pred_data["predictedTbsTon"] > 20.0
    assert len(pred_data["shapContributions"]) >= 3
    feature_names = {item["featureName"] for item in pred_data["shapContributions"]}
    assert "monthSin" not in feature_names and "monthCos" not in feature_names
    assert "dibandingkan rata-rata dasar produksi blok" in pred_data["narrativeSummary"]
    assert "Pola Musiman (Januari)" in pred_data["narrativeSummary"]
