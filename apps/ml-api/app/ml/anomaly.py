"""Hybrid rule-based + Isolation Forest anomaly detection for monthly TBS records."""

from __future__ import annotations

from typing import Any
import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
from app.ml.features import records_to_dataframe


def _evaluate_domain_rules(
    row: pd.Series,
    block_median_yield: float,
) -> tuple[str | None, str | None]:
    """Return (severity, Indonesian reason) when a hard agronomic rule is violated."""
    area = float(row["harvestAreaHa"])
    tbs = float(row["tbsTon"])
    yield_per_ha = tbs / area if area > 0 else 0.0

    if tbs <= 0:
        return (
            "HIGH",
            "Tonase TBS bernilai 0 atau negatif, indikasi data kosong atau salah input.",
        )
    if yield_per_ha > 4.5:
        return (
            "HIGH",
            f"Produktivitas {yield_per_ha:.2f} ton/ha sangat ekstrem (>4,5 ton/ha); "
            f"kemungkinan salah titik desimal (median blok {block_median_yield:.2f} ton/ha).",
        )
    if yield_per_ha < 0.35:
        return (
            "HIGH",
            f"Produktivitas {yield_per_ha:.2f} ton/ha jauh di bawah ambang wajar (<0,35 ton/ha; "
            f"median blok {block_median_yield:.2f} ton/ha).",
        )
    if block_median_yield > 0 and yield_per_ha > block_median_yield * 2.4:
        return (
            "HIGH",
            f"Lonjakan panen {yield_per_ha / block_median_yield:.1f}x lipat dari "
            f"median blok ({block_median_yield:.2f} ton/ha).",
        )
    if block_median_yield > 0 and yield_per_ha < block_median_yield * 0.35:
        return (
            "MEDIUM",
            f"Penurunan drastis menjadi {yield_per_ha:.2f} ton/ha "
            f"(<35% dari median blok {block_median_yield:.2f} ton/ha).",
        )
    return None, None


def detect_production_anomalies(
    records: list[dict[str, Any]],
    contamination: float = 0.08,
) -> dict[str, Any]:
    """Combine agronomic sanity rules with scikit-learn IsolationForest."""
    df = records_to_dataframe(records)
    df["yieldPerHa"] = df["tbsTon"] / df["harvestAreaHa"].clip(lower=0.01)

    block_medians = df.groupby("blockCode")["yieldPerHa"].median().to_dict()
    df["blockMedianYield"] = df["blockCode"].map(block_medians).fillna(1.9)
    df["yieldRatio"] = df["yieldPerHa"] / df["blockMedianYield"].clip(lower=0.1)

    rain_median = float(df["rainfallMm"].dropna().median()) if df["rainfallMm"].notna().any() else 200.0
    fert_median = float(df["fertilizerKg"].dropna().median()) if df["fertilizerKg"].notna().any() else 4000.0
    df["rainfallFilled"] = pd.to_numeric(df["rainfallMm"], errors="coerce").fillna(rain_median)
    df["fertPerHa"] = pd.to_numeric(df["fertilizerKg"], errors="coerce").fillna(fert_median) / df["harvestAreaHa"].clip(lower=0.01)

    feature_matrix = df[
        ["yieldPerHa", "yieldRatio", "tbsTon", "harvestAreaHa", "rainfallFilled", "fertPerHa"]
    ].to_numpy(dtype=float)

    scaled = StandardScaler().fit_transform(feature_matrix)
    effective_contamination = min(max(contamination, 0.01), 0.25)
    iso_forest = IsolationForest(
        n_estimators=150,
        contamination=effective_contamination,
        random_state=42,
    )
    preds = iso_forest.fit_predict(scaled)
    scores = iso_forest.decision_function(scaled)

    anomalies: list[dict[str, Any]] = []
    for idx, row in df.iterrows():
        score = float(scores[idx])
        iso_flagged = int(preds[idx]) == -1
        block_median = float(row["blockMedianYield"])
        rule_severity, rule_reason = _evaluate_domain_rules(row, block_median)

        if not iso_flagged and rule_severity is None:
            continue

        if rule_severity is not None and rule_reason is not None:
            severity = rule_severity
            reason = rule_reason
        else:
            severity = "HIGH" if score < -0.15 else ("MEDIUM" if score < -0.06 else "LOW")
            yield_val = float(row["yieldPerHa"])
            reason = (
                f"Pola kombinasi produksi ({yield_val:.2f} ton/ha), curah hujan, dan pemupukan "
                f"menyimpang dari pola historis blok (median {block_median:.2f} ton/ha)."
            )

        record_id = (
            str(row["recordId"])
            if pd.notna(row["recordId"]) and row["recordId"]
            else f"{row['blockCode']}-{int(row['year'])}-{int(row['month']):02d}"
        )
        anomalies.append(
            {
                "recordId": record_id,
                "isAnomaly": True,
                "anomalyScore": round(score, 4),
                "severity": severity,
                "reasonSummary": reason,
            }
        )

    anomalies.sort(key=lambda item: item["anomalyScore"])
    return {
        "isStub": False,
        "totalEvaluated": len(df),
        "totalAnomalies": len(anomalies),
        "anomalies": anomalies,
    }
