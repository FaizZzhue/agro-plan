"""Prediction & non-technical Indonesian SHAP explanation using TreeExplainer."""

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
    if abs_val < 0.05:
        return f"{label} ({formatted_val}) berdampak netral terhadap estimasi panen."
    if shap_value > 0:
        return (
            f"{label} ({formatted_val}) menaikkan estimasi produksi sekitar "
            f"+{abs_val:.2f} ton TBS."
        )
    return (
        f"{label} ({formatted_val}) menahan estimasi produksi sekitar "
        f"-{abs_val:.2f} ton TBS."
    )


def _build_narrative_summary(
    block_code: str,
    target_year: int,
    target_month: int,
    predicted_ton: float,
    contributions: list[dict[str, Any]],
) -> str:
    month_label = MONTH_NAMES_ID[target_month] if 1 <= target_month <= 12 else str(target_month)
    positives = [c["featureLabel"].lower() for c in contributions if c["shapValue"] > 0.25][:2]
    negatives = [c["featureLabel"].lower() for c in contributions if c["shapValue"] < -0.25][:2]

    parts = [
        f"Prediksi produksi Blok {block_code} untuk {month_label} {target_year} "
        f"sebesar {predicted_ton:.2f} ton TBS."
    ]
    if positives:
        parts.append(f"Faktor pendorong utama: {' dan '.join(positives)}.")
    if negatives:
        parts.append(f"Faktor penahan utama: {' dan '.join(negatives)}.")
    return " ".join(parts)


def predict_and_explain(
    model_version_tag: str,
    artifact_path: str,
    target_year: int,
    target_month: int,
    block_payload: dict[str, Any],
) -> dict[str, Any]:
    """Run model inference and compute SHAP TreeExplainer feature attributions."""
    bundle, _loaded_path = load_artifact(artifact_path)
    model = bundle["model"]
    feature_cols: list[str] = list(bundle["featureColumns"])
    medians: dict[str, float] = dict(bundle.get("medians") or {})
    residual_std = float(bundle.get("residualStd", 4.0))

    x_row = build_inference_row(target_month, block_payload, feature_cols, medians)
    predicted_ton = round(max(0.0, float(model.predict(x_row)[0])), 2)
    margin = max(1.5, 1.28 * residual_std)
    lower_bound = round(max(0.0, predicted_ton - margin), 2)
    upper_bound = round(predicted_ton + margin, 2)

    explainer = shap.TreeExplainer(model)
    shap_vals = explainer.shap_values(x_row)
    shap_vector = np.asarray(shap_vals, dtype=float).reshape(-1)
    expected_raw = explainer.expected_value
    base_value = float(
        np.asarray(expected_raw, dtype=float).reshape(-1)[0]
    )

    raw_items: list[dict[str, Any]] = []
    for idx, feature_name in enumerate(feature_cols):
        val = float(x_row.iloc[0, idx])
        s_val = float(shap_vector[idx])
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

    raw_items.sort(key=lambda item: abs(item["shapValue"]), reverse=True)
    contributions = [
        {**item, "rank": rank_idx}
        for rank_idx, item in enumerate(raw_items[:6], start=1)
    ]

    narrative = _build_narrative_summary(
        block_code=str(block_payload["blockCode"]),
        target_year=target_year,
        target_month=target_month,
        predicted_ton=predicted_ton,
        contributions=contributions,
    )

    return {
        "isStub": False,
        "modelVersionTag": bundle.get("versionTag", model_version_tag),
        "predictedTbsTon": predicted_ton,
        "lowerBoundTon": lower_bound,
        "upperBoundTon": upper_bound,
        "baseValueTon": round(base_value, 2),
        "narrativeSummary": narrative,
        "shapContributions": contributions,
    }
