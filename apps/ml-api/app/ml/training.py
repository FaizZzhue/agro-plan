"""Chronological period-level training comparing Random Forest vs XGBoost."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score, root_mean_squared_error
from xgboost import XGBRegressor
from app.ml.features import build_temporal_features, records_to_dataframe
from app.ml.storage import BASELINE_ARTIFACT_NAME, save_artifact


def _compute_metrics(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    mae = float(mean_absolute_error(y_true, y_pred))
    rmse = float(root_mean_squared_error(y_true, y_pred))
    safe_denom = np.where(np.abs(y_true) < 1e-6, 1.0, np.abs(y_true))
    mape = float(np.mean(np.abs((y_true - y_pred) / safe_denom)) * 100.0)
    r2 = float(r2_score(y_true, y_pred)) if len(y_true) > 1 else 0.0
    return {
        "mae": round(mae, 3),
        "rmse": round(rmse, 3),
        "mape": round(mape, 3),
        "r2": round(r2, 4),
    }


def _split_by_full_period(
    df: pd.DataFrame,
    train_ratio: float,
) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Split strictly on complete (year, month) boundaries so no month straddles train/test."""
    work = df.copy()
    work["_periodKey"] = work["year"].astype(int) * 100 + work["month"].astype(int)
    unique_periods = sorted(work["_periodKey"].unique().tolist())

    if len(unique_periods) < 2:
        split_idx = max(12, min(len(work) - 4, int(len(work) * train_ratio)))
        return (
            work.iloc[:split_idx].drop(columns=["_periodKey"]).reset_index(drop=True),
            work.iloc[split_idx:].drop(columns=["_periodKey"]).reset_index(drop=True),
        )

    period_cut = max(1, min(len(unique_periods) - 1, int(round(len(unique_periods) * train_ratio))))
    train_periods = set(unique_periods[:period_cut])

    train_df = work[work["_periodKey"].isin(train_periods)].drop(columns=["_periodKey"]).reset_index(drop=True)
    test_df = work[~work["_periodKey"].isin(train_periods)].drop(columns=["_periodKey"]).reset_index(drop=True)
    return train_df, test_df


def train_and_compare_models(
    records: list[dict[str, Any]],
    train_ratio: float = 0.8,
    artifact_prefix: str = "models",
    save_as_baseline: bool = False,
) -> dict[str, Any]:
    """Train RandomForestRegressor and XGBRegressor on a full-month chronological split."""
    raw_df = records_to_dataframe(records)
    df, feature_cols, medians = build_temporal_features(raw_df)
    train_df, test_df = _split_by_full_period(df, train_ratio)

    x_train = train_df[feature_cols]
    y_train = train_df["tbsTon"].to_numpy(dtype=float)
    x_test = test_df[feature_cols]
    y_test = test_df["tbsTon"].to_numpy(dtype=float)

    rf_model = RandomForestRegressor(
        n_estimators=180,
        max_depth=12,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1,
    )
    rf_model.fit(x_train, y_train)
    rf_preds = rf_model.predict(x_test)
    rf_metrics = _compute_metrics(y_test, rf_preds)

    xgb_model = XGBRegressor(
        n_estimators=220,
        max_depth=5,
        learning_rate=0.05,
        subsample=0.85,
        colsample_bytree=0.85,
        random_state=42,
        n_jobs=4,
    )
    xgb_model.fit(x_train, y_train)
    xgb_preds = xgb_model.predict(x_test)
    xgb_metrics = _compute_metrics(y_test, xgb_preds)

    timestamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    prefix = artifact_prefix.strip("/") or "models"

    rf_tag = f"rf-{timestamp}"
    rf_path = f"{prefix}/{rf_tag}.joblib"
    save_artifact(
        {
            "model": rf_model,
            "algorithm": "RANDOM_FOREST",
            "versionTag": rf_tag,
            "featureColumns": feature_cols,
            "medians": medians,
            # Store test RMSE explicitly for consistent ±1.28 * RMSE (80% interval)
            "testRmse": rf_metrics["rmse"],
            "metrics": rf_metrics,
        },
        rf_path,
    )

    xgb_tag = f"xgb-{timestamp}"
    xgb_path = f"{prefix}/{xgb_tag}.joblib"
    save_artifact(
        {
            "model": xgb_model,
            "algorithm": "XGBOOST",
            "versionTag": xgb_tag,
            "featureColumns": feature_cols,
            "medians": medians,
            "testRmse": xgb_metrics["rmse"],
            "metrics": xgb_metrics,
        },
        xgb_path,
    )

    recommended = "XGBOOST" if xgb_metrics["rmse"] <= rf_metrics["rmse"] else "RANDOM_FOREST"

    if save_as_baseline:
        best_bundle = (
            {
                "model": xgb_model,
                "algorithm": "XGBOOST",
                "versionTag": "baseline-xgb-v1",
                "featureColumns": feature_cols,
                "medians": medians,
                "testRmse": xgb_metrics["rmse"],
                "metrics": xgb_metrics,
            }
            if recommended == "XGBOOST"
            else {
                "model": rf_model,
                "algorithm": "RANDOM_FOREST",
                "versionTag": "baseline-rf-v1",
                "featureColumns": feature_cols,
                "medians": medians,
                "testRmse": rf_metrics["rmse"],
                "metrics": rf_metrics,
            }
        )
        save_artifact(best_bundle, BASELINE_ARTIFACT_NAME)

    return {
        "isStub": False,
        "split": {
            "trainStartPeriod": f"{int(train_df.iloc[0]['year'])}-{int(train_df.iloc[0]['month']):02d}",
            "trainEndPeriod": f"{int(train_df.iloc[-1]['year'])}-{int(train_df.iloc[-1]['month']):02d}",
            "testStartPeriod": f"{int(test_df.iloc[0]['year'])}-{int(test_df.iloc[0]['month']):02d}",
            "testEndPeriod": f"{int(test_df.iloc[-1]['year'])}-{int(test_df.iloc[-1]['month']):02d}",
            "trainRows": len(train_df),
            "testRows": len(test_df),
        },
        "featureColumns": feature_cols,
        "recommendedAlgorithm": recommended,
        "models": [
            {
                "versionTag": rf_tag,
                "algorithm": "RANDOM_FOREST",
                "artifactPath": rf_path,
                "metrics": rf_metrics,
            },
            {
                "versionTag": xgb_tag,
                "algorithm": "XGBOOST",
                "artifactPath": xgb_path,
                "metrics": xgb_metrics,
            },
        ],
    }
