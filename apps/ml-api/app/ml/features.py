"""Leakage-free temporal feature engineering for AgroPlan."""

from __future__ import annotations

import math
from typing import Any
import numpy as np
import pandas as pd

CORE_FEATURE_COLUMNS: list[str] = [
    "harvestAreaHa",
    "rainfallMm",
    "rainDays",
    "fertilizerKg",
    "monthSin",
    "monthCos",
    "tbsTonLag1",
    "tbsTonLag3",
    "tbsTonRolling3",
]

FEATURE_LABELS_ID: dict[str, str] = {
    "harvestAreaHa": "Luas Panen Efektif",
    "rainfallMm": "Curah Hujan Bulanan",
    "rainDays": "Jumlah Hari Hujan",
    "fertilizerKg": "Dosis Pemupukan",
    "monthSin": "Pola Musiman (Fase 1)",
    "monthCos": "Pola Musiman (Fase 2)",
    "tbsTonLag1": "Produksi Bulan Lalu",
    "tbsTonLag3": "Produksi 3 Bulan Lalu",
    "tbsTonRolling3": "Rata-rata Produksi 3 Bulan Terakhir",
    "palmAgeYears": "Umur Tanaman Sawit",
}

FEATURE_UNITS_ID: dict[str, str] = {
    "harvestAreaHa": "ha",
    "rainfallMm": "mm",
    "rainDays": "hari",
    "fertilizerKg": "kg",
    "tbsTonLag1": "ton",
    "tbsTonLag3": "ton",
    "tbsTonRolling3": "ton",
    "palmAgeYears": "tahun",
}

DEFAULT_FALLBACK_MEDIANS: dict[str, float] = {
    "harvestAreaHa": 40.0,
    "rainfallMm": 200.0,
    "rainDays": 13.0,
    "fertilizerKg": 4000.0,
    "monthSin": 0.0,
    "monthCos": 0.0,
    "tbsTonLag1": 78.0,
    "tbsTonLag3": 78.0,
    "tbsTonRolling3": 78.0,
    "palmAgeYears": 10.0,
}


def records_to_dataframe(records: list[dict[str, Any]]) -> pd.DataFrame:
    """Flatten ProductionRecord dicts + numeric extraFeatures into a DataFrame."""
    rows: list[dict[str, Any]] = []
    for rec in records:
        row: dict[str, Any] = {
            "recordId": rec.get("recordId"),
            "blockCode": str(rec["blockCode"]),
            "year": int(rec["year"]),
            "month": int(rec["month"]),
            "harvestAreaHa": float(rec["harvestAreaHa"]),
            "tbsTon": float(rec["tbsTon"]),
            "bunchCount": rec.get("bunchCount"),
            "avgBunchWeightKg": rec.get("avgBunchWeightKg"),
            "rainfallMm": rec.get("rainfallMm"),
            "rainDays": rec.get("rainDays"),
            "fertilizerKg": rec.get("fertilizerKg"),
        }
        extra = rec.get("extraFeatures") or {}
        if isinstance(extra, dict):
            palm_age = extra.get("palmAgeYears") or extra.get("palm_age_years")
            if isinstance(palm_age, (int, float)):
                row["palmAgeYears"] = float(palm_age)
        rows.append(row)

    df = pd.DataFrame(rows)
    df = df.sort_values(["blockCode", "year", "month"]).reset_index(drop=True)
    return df


def build_temporal_features(
    df: pd.DataFrame,
    medians: dict[str, float] | None = None,
) -> tuple[pd.DataFrame, list[str], dict[str, float]]:
    """Compute strictly past-only lag/rolling features and cyclical month encoding.

    All lags use `.shift(1)` or `.shift(3)` per block after chronological sorting,
    guaranteeing zero future data leakage.
    """
    work = df.sort_values(["blockCode", "year", "month"]).reset_index(drop=True).copy()

    radians = 2.0 * math.pi * (work["month"].astype(float) - 1.0) / 12.0
    work["monthSin"] = np.sin(radians)
    work["monthCos"] = np.cos(radians)

    grouped_tbs = work.groupby("blockCode")["tbsTon"]
    work["tbsTonLag1"] = grouped_tbs.shift(1)
    work["tbsTonLag3"] = grouped_tbs.shift(3)
    work["tbsTonRolling3"] = grouped_tbs.transform(
        lambda series: series.shift(1).rolling(window=3, min_periods=1).mean()
    )

    feature_cols = list(CORE_FEATURE_COLUMNS)
    if "palmAgeYears" in work.columns and work["palmAgeYears"].notna().mean() >= 0.5:
        feature_cols.append("palmAgeYears")

    resolved_medians: dict[str, float] = {}
    for col in feature_cols:
        if medians and col in medians:
            fill_val = float(medians[col])
        else:
            col_median = work[col].dropna().median()
            fill_val = (
                float(col_median)
                if pd.notna(col_median)
                else DEFAULT_FALLBACK_MEDIANS.get(col, 0.0)
            )
        resolved_medians[col] = round(fill_val, 4)
        work[col] = pd.to_numeric(work[col], errors="coerce").fillna(fill_val)

    # Restore chronological order across all blocks for time-based train/test split
    work = work.sort_values(["year", "month", "blockCode"]).reset_index(drop=True)
    return work, feature_cols, resolved_medians


def build_inference_row(
    target_month: int,
    block_payload: dict[str, Any],
    feature_columns: list[str],
    medians: dict[str, float],
) -> pd.DataFrame:
    """Build a single-row DataFrame aligned strictly to trained feature_columns."""
    radians = 2.0 * math.pi * (float(target_month) - 1.0) / 12.0
    extra = block_payload.get("extraFeatures") or {}
    palm_age = (
        extra.get("palmAgeYears") or extra.get("palm_age_years")
        if isinstance(extra, dict)
        else None
    )

    harvest_area = float(block_payload["harvestAreaHa"])
    estimated_baseline = harvest_area * 1.95
    lag1 = block_payload.get("tbsTonLag1")
    rolling3 = block_payload.get("tbsTonRolling3")

    raw_values: dict[str, float | None] = {
        "harvestAreaHa": harvest_area,
        "rainfallMm": block_payload.get("rainfallMm"),
        "rainDays": block_payload.get("rainDays"),
        "fertilizerKg": block_payload.get("fertilizerKg"),
        "monthSin": math.sin(radians),
        "monthCos": math.cos(radians),
        "tbsTonLag1": float(lag1) if lag1 is not None else estimated_baseline,
        "tbsTonLag3": float(rolling3) if rolling3 is not None else (
            float(lag1) if lag1 is not None else estimated_baseline
        ),
        "tbsTonRolling3": float(rolling3) if rolling3 is not None else (
            float(lag1) if lag1 is not None else estimated_baseline
        ),
        "palmAgeYears": float(palm_age) if isinstance(palm_age, (int, float)) else None,
    }

    row: dict[str, float] = {}
    for col in feature_columns:
        val = raw_values.get(col)
        if val is None or (isinstance(val, float) and math.isnan(val)):
            row[col] = float(medians.get(col, DEFAULT_FALLBACK_MEDIANS.get(col, 0.0)))
        else:
            row[col] = float(val)

    return pd.DataFrame([row], columns=feature_columns)


def format_feature_value(feature_name: str, value: float) -> str:
    unit = FEATURE_UNITS_ID.get(feature_name, "")
    if feature_name in ("monthSin", "monthCos"):
        return f"{value:+.2f}"
    if feature_name in ("rainDays", "palmAgeYears"):
        return f"{int(round(value))} {unit}".strip()
    return f"{value:,.1f} {unit}".strip()
