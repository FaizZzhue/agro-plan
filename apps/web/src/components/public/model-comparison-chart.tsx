"use client";

import * as React from "react";
import { useInView } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CALIBRATED_DATA_FOOTNOTE,
  MODEL_EVALUATION_SAMPLE,
} from "@/lib/company-profile";

const METRIC_SERIES = [
  {
    metric: "MAE (ton)",
    XGBoost: MODEL_EVALUATION_SAMPLE[0].mae,
    "Random Forest": MODEL_EVALUATION_SAMPLE[1].mae,
  },
  {
    metric: "RMSE (ton)",
    XGBoost: MODEL_EVALUATION_SAMPLE[0].rmse,
    "Random Forest": MODEL_EVALUATION_SAMPLE[1].rmse,
  },
  {
    metric: "MAPE (%)",
    XGBoost: MODEL_EVALUATION_SAMPLE[0].mape,
    "Random Forest": MODEL_EVALUATION_SAMPLE[1].mape,
  },
];

export function ModelComparisonChart() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-border bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-4">
        <div>
          <p className="text-xs font-semibold text-[#1e4d36]">
            Evaluasi Galat Model (Lebih Rendah Lebih Baik)
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-[#132a1e]">
            Perbandingan XGBoost vs Random Forest
          </h3>
        </div>
        <span className="text-[11px] font-medium text-[#4a6157]">
          {CALIBRATED_DATA_FOOTNOTE}
        </span>
      </div>

      <div className="mt-5 h-64 w-full">
        {inView ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={METRIC_SERIES}
              margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e4ece9"
                vertical={false}
              />
              <XAxis dataKey="metric" tick={{ fontSize: 12, fill: "#132a1e" }} />
              <YAxis tick={{ fontSize: 12, fill: "#5c706a" }} />
              <Tooltip
                formatter={(value: unknown) => {
                  const num = typeof value === "number" ? value : Number(value);
                  return num.toFixed(3).replace(".", ",");
                }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e4ece9",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar
                dataKey="XGBoost"
                fill="#132a1e"
                radius={[6, 6, 0, 0]}
                barSize={28}
                isAnimationActive
                animationDuration={750}
              />
              <Bar
                dataKey="Random Forest"
                fill="#72b7a3"
                radius={[6, 6, 0, 0]}
                barSize={28}
                isAnimationActive
                animationDuration={850}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full rounded-xl bg-[#f7f6f2]" />
        )}
      </div>

      <p className="mt-3 border-t border-border pt-3 text-xs text-[#4a6157]">
        {CALIBRATED_DATA_FOOTNOTE} · Pengujian period-level split penuh per
        bulan (2023-01 s.d. 2025-05 latih; 2025-06 s.d. 2025-12 uji).
      </p>
    </div>
  );
}
