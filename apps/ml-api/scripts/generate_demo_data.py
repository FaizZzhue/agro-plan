"""Generate calibrated synthetic oil palm datasets for AgroPlan testing & demo.

Outputs (relative to repo root):
  - sample-data/demo_agroplan_20blok_36bulan.csv (720 rows + 7 injected anomalies)
  - sample-data/demo_upload_test_anomalies.csv (14 rows: valid, malformed, anomaly)

All rows carry `dataset_source=Simulasi Demo` so demo data is never confused
with the real Mendeley 93k3733p6x/2 dataset.
"""

from __future__ import annotations

import csv
import math
from pathlib import Path
import numpy as np
import pandas as pd

REPO_ROOT = Path(__file__).resolve().parents[3]
SAMPLE_DIR = REPO_ROOT / "sample-data"
SEED = 20261228


def palm_age_yield_factor(age_years: float) -> float:
    """Non-linear oil palm yield curve peaking between ages 9 and 14."""
    if age_years < 3:
        return 0.35
    if age_years <= 12:
        return 0.55 + 0.60 * math.sin(((age_years - 3) / 9.0) * (math.pi / 2))
    decline = max(0.72, 1.15 - 0.025 * (age_years - 12))
    return decline


def build_blocks(rng: np.random.Generator) -> list[dict[str, float | int | str]]:
    blocks: list[dict[str, float | int | str]] = []
    soil_types = ["Mineral Podsolik", "Aluvial", "Gambut Dangkal", "Latosol"]
    for afd in range(1, 5):
        for idx in range(1, 6):
            code = f"AFD{afd}-B{idx:02d}"
            area_ha = round(float(rng.uniform(32.0, 52.0)), 2)
            planting_year = int(rng.integers(2010, 2020))
            soil = soil_types[(afd + idx) % len(soil_types)]
            fertility_bias = float(rng.normal(1.0, 0.07))
            blocks.append(
                {
                    "block_code": code,
                    "area_ha": area_ha,
                    "planting_year": planting_year,
                    "soil_type": soil,
                    "fertility_bias": fertility_bias,
                }
            )
    return blocks


def generate_720_row_dataset() -> pd.DataFrame:
    rng = np.random.default_rng(SEED)
    blocks = build_blocks(rng)
    rows: list[dict[str, object]] = []

    for block in blocks:
        rain_history: list[float] = [200.0, 205.0, 195.0]
        prev_tbs = float(block["area_ha"]) * 1.90

        for step in range(36):
            year = 2023 + (step // 12)
            month = (step % 12) + 1
            palm_age = year - int(block["planting_year"])
            area_ha = float(block["area_ha"])

            seasonal_rain = 210.0 + 75.0 * math.sin(2 * math.pi * (month - 1) / 12.0)
            rainfall_mm = round(max(40.0, seasonal_rain + float(rng.normal(0, 28))), 2)
            rain_days = int(np.clip(round(rainfall_mm / 16.0 + rng.normal(0, 1.5)), 3, 27))
            fertilizer_kg = round(area_ha * float(rng.uniform(85.0, 118.0)), 2)

            rain_lag_avg = float(np.mean(rain_history[-3:]))
            rain_effect = 1.0 + 0.14 * math.tanh((rain_lag_avg - 190.0) / 80.0)
            fert_effect = 1.0 + 0.08 * ((fertilizer_kg / area_ha - 100.0) / 20.0)
            seasonal_harvest = 1.0 + 0.12 * math.sin(2 * math.pi * (month - 4) / 12.0)
            age_factor = palm_age_yield_factor(palm_age)

            base_yield_per_ha = (
                1.88
                * age_factor
                * rain_effect
                * fert_effect
                * seasonal_harvest
                * float(block["fertility_bias"])
            )
            lag_blend = 0.25 * (prev_tbs / area_ha) + 0.75 * base_yield_per_ha
            noisy_yield = max(0.65, lag_blend + float(rng.normal(0, 0.08)))
            tbs_ton = round(area_ha * noisy_yield, 2)

            avg_bunch_weight = round(
                float(np.clip(11.5 + 0.55 * min(palm_age, 14) + rng.normal(0, 0.4), 9.0, 22.0)),
                2,
            )
            bunch_count = int(round((tbs_ton * 1000.0) / avg_bunch_weight))

            rows.append(
                {
                    "block_code": block["block_code"],
                    "year": year,
                    "month": month,
                    "harvest_area_ha": area_ha,
                    "tbs_ton": tbs_ton,
                    "bunch_count": bunch_count,
                    "avg_bunch_weight_kg": avg_bunch_weight,
                    "rainfall_mm": rainfall_mm,
                    "rain_days": rain_days,
                    "fertilizer_kg": fertilizer_kg,
                    "palm_age_years": palm_age,
                    "soil_type": block["soil_type"],
                    "dataset_source": "Simulasi Demo",
                }
            )
            rain_history.append(rainfall_mm)
            prev_tbs = tbs_ton

    df = pd.DataFrame(rows)

    # Inject 7 realistic data-entry anomalies (10x decimal error, extreme drop, impossible spike)
    injections: list[tuple[int, str, float]] = [
        (45, "tbs_ton", round(float(df.loc[45, "tbs_ton"]) * 10.0, 2)),
        (128, "tbs_ton", round(float(df.loc[128, "tbs_ton"]) * 8.5, 2)),
        (214, "tbs_ton", 4.20),
        (310, "tbs_ton", round(float(df.loc[310, "tbs_ton"]) * 9.2, 2)),
        (422, "tbs_ton", 3.10),
        (555, "tbs_ton", round(float(df.loc[555, "tbs_ton"]) * 7.8, 2)),
        (660, "tbs_ton", 2.50),
    ]
    for idx, col, value in injections:
        df.loc[idx, col] = value
        df.loc[idx, "bunch_count"] = int(
            round((value * 1000.0) / float(df.loc[idx, "avg_bunch_weight_kg"]))
        )

    return df


def write_upload_test_csv(path: Path) -> None:
    headers = [
        "block_code",
        "year",
        "month",
        "harvest_area_ha",
        "tbs_ton",
        "bunch_count",
        "avg_bunch_weight_kg",
        "rainfall_mm",
        "rain_days",
        "fertilizer_kg",
        "dataset_source",
    ]
    rows = [
        # 8 valid normal rows
        ["AFD1-B01", 2025, 10, 42.50, 86.20, 5380, 16.02, 215.0, 13, 4200, "Simulasi Demo"],
        ["AFD1-B01", 2025, 11, 42.50, 89.40, 5550, 16.11, 232.0, 15, 4250, "Simulasi Demo"],
        ["AFD1-B02", 2025, 10, 38.00, 75.10, 4814, 15.60, 215.0, 13, 3800, "Simulasi Demo"],
        ["AFD1-B02", 2025, 11, 38.00, 77.80, 4955, 15.70, 232.0, 15, 3850, "Simulasi Demo"],
        ["AFD2-B01", 2025, 10, 45.00, 92.30, 5594, 16.50, 208.0, 12, 4500, "Simulasi Demo"],
        ["AFD2-B01", 2025, 11, 45.00, 95.10, 5728, 16.60, 224.0, 14, 4550, "Simulasi Demo"],
        ["AFD2-B02", 2025, 10, 40.25, 79.40, 5025, 15.80, 208.0, 12, 4000, "Simulasi Demo"],
        ["AFD3-B01", 2025, 10, 36.50, 70.60, 4675, 15.10, 228.0, 15, 3650, "Simulasi Demo"],
        # 3 anomaly rows (valid schema, extreme values for Isolation Forest / rules)
        ["AFD1-B01", 2025, 12, 42.50, 885.00, 55312, 16.00, 240.0, 16, 4200, "Simulasi Demo"],
        ["AFD2-B02", 2025, 11, 40.25, 3.20, 202, 15.84, 224.0, 14, 4000, "Simulasi Demo"],
        ["AFD3-B02", 2025, 10, 41.00, 620.00, 39743, 15.60, 228.0, 15, 4100, "Simulasi Demo"],
        # 3 malformed rows (should be rejected by Zod server-side validation)
        ["", 2025, 12, 40.00, 80.00, 5000, 16.00, 200.0, 12, 4000, "Simulasi Demo"],
        ["AFD3-B01", 2025, 15, 36.50, 72.00, 4700, 15.30, 210.0, 13, 3600, "Simulasi Demo"],
        ["AFD3-B02", 2025, 11, -12.00, 74.00, 4750, 15.58, 215.0, 14, 4100, "Simulasi Demo"],
    ]

    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(headers)
        writer.writerows(rows)


def main() -> None:
    SAMPLE_DIR.mkdir(parents=True, exist_ok=True)
    main_csv = SAMPLE_DIR / "demo_agroplan_20blok_36bulan.csv"
    upload_csv = SAMPLE_DIR / "demo_upload_test_anomalies.csv"

    df = generate_720_row_dataset()
    df.to_csv(main_csv, index=False)
    write_upload_test_csv(upload_csv)

    print(f"Generated {main_csv.name}: {len(df)} rows across {df['block_code'].nunique()} blocks.")
    print(f"Generated {upload_csv.name}: 14 rows (8 valid, 3 anomaly, 3 malformed).")


if __name__ == "__main__":
    main()
