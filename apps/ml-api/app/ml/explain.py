"""Prediction & non-technical Indonesian SHAP explanation using TreeExplainer.

Prediction interval convention:
  lowerBoundTon / upperBoundTon = predictedTbsTon ± 1.28 * testRmse (~80% interval).
Seasonal SHAP convention:
  `monthSin` and `monthCos` are summed into a single `seasonalPattern` contributor
  labeled `Pola Musiman (<Nama Bulan>)` so non-technical users never see trig terms.
"""

from __future__ import annotations

from typing import Any
import numpy as np
import shap
from app.ml.features import (
    FEATURE_LABELS_ID,
    build_inference_row,
    format_feature_value,
)
from app.ml.storage import load_artifact

INTERVAL_Z_80 = 1.28

MONTH_NAMES_ID = [
    "",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
]


def _build_plain_explanation(
    label: str,
    formatted_val: str,
    shap_value: float,
) -> str:
    abs_val = abs(shap_value)
    subject = label if formatted_val in label else f"{label} ({formatted_val})"
    if abs_val < 0.05:
        return (
            f"{subject} berdampak netral dibandingkan "
            "rata-rata dasar produksi blok."
        )
    if shap_value > 0:
        return (
            f"{subject} menaikkan estimasi produksi sekitar "
            f"+{abs_val:.2f} ton TBS dibandingkan rata-rata dasar produksi blok."
        )
    return (
        f"{subject} menahan estimasi produksi sekitar "
        f"-{abs_val:.2f} ton TBS dibandingkan rata-rata dasar produksi blok."
    )


def _build_narrative_summary(
    block_code: str,
    target_year: int,
    target_month: int,
    predicted_ton: float,
    lower_bound: float,
    upper_bound: float,
    base_value: float,
    contributions: list[dict[str, Any]],
) -> str:
    month_label = MONTH_NAMES_ID[target_month] if 1 <= target_month <= 12 else str(target_month)
    positives = [c["featureLabel"].lower() for c in contributions if c["shapValue"] > 0.25][:2]
    negatives = [c["featureLabel"].lower() for c in contributions if c["shapValue"] < -0.25][:2]
    delta = predicted_ton - base_value
    comparison = (
        f"lebih tinggi {abs(delta):.2f} ton"
        if delta >= 0
        else f"lebih rendah {abs(delta):.2f} ton"
    )

    parts = [
        f"Prediksi produksi Blok {block_code} untuk {month_label} {target_year} "
        f"sebesar {predicted_ton:.2f} ton TBS (rentang 80%: {lower_bound:.2f}–{upper_bound:.2f} ton, "
        f"{comparison} dibandingkan rata-rata dasar produksi blok {base_value:.2f} ton)."
    ]
    if positives:
        parts.append(f"Faktor pendorong utama: {' dan '.join(positives)}.")
    if negatives:
        parts.append(f"Faktor penahan utama: {' dan '.join(negatives)}.")
    return " ".join(parts)


def _aggregate_shap_items(
    feature_cols: list[str],
    x_row_values: list[float],
    shap_vector: np.ndarray,
    month_label: str,
) -> list[dict[str, Any]]:
    raw_items: list[dict[str, Any]] = []
    seasonal_sum = 0.0
    has_seasonal = False

    for idx, feature_name in enumerate(feature_cols):
        s_val = float(shap_vector[idx])
        if feature_name in ("monthSin", "monthCos"):
            seasonal_sum += s_val
            has_seasonal = True
            continue

        val = float(x_row_values[idx])
        label = FEATURE_LABELS_ID.get(feature_name, feature_name)
        formatted_val = format_feature_value(feature_name, val)
        direction = (
            "POSITIVE" if s_val > 0.05 else ("NEGATIVE" if s_val < -0.05 else "NEUTRAL")
        )
        raw_items.append(
            {
                "featureName": feature_name,
                "featureLabel": label,
                "featureValue": formatted_val,
                "shapValue": round(s_val, 3),
                "impactDirection": direction,
                "plainExplanation": _build_plain_explanation(label, formatted_val, s_val),
            }
        )

    if has_seasonal:
        seasonal_label = f"Pola Musiman ({month_label})"
        direction = (
            "POSITIVE"
            if seasonal_sum > 0.05
            else ("NEGATIVE" if seasonal_sum < -0.05 else "NEUTRAL")
        )
        raw_items.append(
            {
                "featureName": "seasonalPattern",
                "featureLabel": seasonal_label,
                "featureValue": month_label,
                "shapValue": round(seasonal_sum, 3),
                "impactDirection": direction,
                "plainExplanation": _build_plain_explanation(
                    seasonal_label, month_label, seasonal_sum
                ),
            }
        )

    raw_items.sort(key=lambda item: abs(item["shapValue"]), reverse=True)
    return [
        {**item, "rank": rank_idx}
        for rank_idx, item in enumerate(raw_items[:6], start=1)
    ]


def predict_and_explain(
    model_version_tag: str,
    artifact_path: str,
    target_year: int,
    target_month: int,
    block_payload: dict[str, Any],
) -> dict[str, Any]:
    """Run model inference and compute aggregated SHAP TreeExplainer attributions."""
    bundle, _loaded_path = load_artifact(artifact_path)
    model = bundle["model"]
    feature_cols: list[str] = list(bundle["featureColumns"])
    medians: dict[str, float] = dict(bundle.get("medians") or {})
    test_rmse = float(bundle.get("testRmse", bundle.get("residualStd", 4.5)))

    x_row = build_inference_row(target_month, block_payload, feature_cols, medians)
    predicted_ton = round(max(0.0, float(model.predict(x_row)[0])), 2)
    margin = max(1.5, INTERVAL_Z_80 * test_rmse)
    lower_bound = round(max(0.0, predicted_ton - margin), 2)
    upper_bound = round(predicted_ton + margin, 2)

    explainer = shap.TreeExplainer(model)
    shap_vals = explainer.shap_values(x_row)
    shap_vector = np.asarray(shap_vals, dtype=float).reshape(-1)
    expected_raw = explainer.expected_value
    base_value = round(float(np.asarray(expected_raw, dtype=float).reshape(-1)[0]), 2)

    month_label = MONTH_NAMES_ID[target_month] if 1 <= target_month <= 12 else str(target_month)
    contributions = _aggregate_shap_items(
        feature_cols=feature_cols,
        x_row_values=[float(x_row.iloc[0, i]) for i in range(len(feature_cols))],
        shap_vector=shap_vector,
        month_label=month_label,
    )

    narrative = _build_narrative_summary(
        block_code=str(block_payload["blockCode"]),
        target_year=target_year,
        target_month=target_month,
        predicted_ton=predicted_ton,
        lower_bound=lower_bound,
        upper_bound=upper_bound,
        base_value=base_value,
        contributions=contributions,
    )

    return {
        "isStub": False,
        "modelVersionTag": bundle.get("versionTag", model_version_tag),
        "predictedTbsTon": predicted_ton,
        "lowerBoundTon": lower_bound,
        "upperBoundTon": upper_bound,
        "baseValueTon": base_value,
        "narrativeSummary": narrative,
        "shapContributions": contributions,
    }
