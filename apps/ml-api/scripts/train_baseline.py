"""Train and save the bundled baseline .joblib model for cold-start safety."""

from __future__ import annotations

import sys
from pathlib import Path
import pandas as pd

ML_API_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = ML_API_ROOT.parents[1]
sys.path.insert(0, str(ML_API_ROOT))

from app.ml.training import train_and_compare_models  # noqa: E402


def main() -> None:
    csv_path = REPO_ROOT / "sample-data" / "demo_agroplan_20blok_36bulan.csv"
    df = pd.read_csv(csv_path)

    # Exclude injected extreme anomalies (>4.5 or <0.35 ton/ha) before baseline training
    yield_per_ha = df["tbs_ton"] / df["harvest_area_ha"]
    clean_df = df[(yield_per_ha >= 0.35) & (yield_per_ha <= 4.5)].reset_index(drop=True)

    records = [
        {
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
        for _, row in clean_df.iterrows()
    ]

    result = train_and_compare_models(
        records=records,
        train_ratio=0.8,
        artifact_prefix="baseline/runs",
        save_as_baseline=True,
    )
    print("Baseline training complete:")
    print(f"Split: {result['split']}")
    print(f"Recommended: {result['recommendedAlgorithm']}")
    for model in result["models"]:
        print(f"  - {model['algorithm']}: {model['metrics']}")


if __name__ == "__main__":
    main()
