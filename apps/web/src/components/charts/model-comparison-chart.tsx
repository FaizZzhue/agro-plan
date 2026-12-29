"use client";

import * as React from "react";
import { useInView } from "motion/react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ModelMetricRow } from "@/types/public";

type ModelComparisonChartProps = { models: readonly ModelMetricRow[]; footnote: string };

export function ModelComparisonChart({ models, footnote }: ModelComparisonChartProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [first, second] = models;
  const series = React.useMemo(
    () =>
      first && second
        ? [
            { metric: "MAE (ton)", XGBoost: first.mae, "Random Forest": second.mae },
            { metric: "RMSE (ton)", XGBoost: first.rmse, "Random Forest": second.rmse },
            { metric: "MAPE (%)", XGBoost: first.mape, "Random Forest": second.mape },
          ]
        : [],
    [first, second]
  );

  return (
    <div ref={ref} className="rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-4">
        <div>
          <p className="text-xs font-semibold text-[#1e4d36]">Evaluasi Galat Model (Lebih Rendah Lebih Baik)</p>
          <h3 className="mt-1 font-display text-base font-semibold text-[#132a1e]">Perbandingan XGBoost vs Random Forest</h3>
        </div>
        <span className="text-[11px] font-medium text-[#4a6157]">{footnote}</span>
      </div>
      <div className="mt-5 h-64 w-full">
        {inView ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" vertical={false} />
              <XAxis dataKey="metric" tick={{ fontSize: 12, fill: "#132a1e" }} />
              <YAxis tick={{ fontSize: 12, fill: "#5c706a" }} />
              <Tooltip formatter={(v: unknown) => Number(v).toFixed(3).replace(".", ",")} contentStyle={{ borderRadius: "12px", border: "1px solid #e4ece9", fontSize: "12px" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="XGBoost" fill="#132a1e" radius={[6, 6, 0, 0]} barSize={28} isAnimationActive animationDuration={750} />
              <Bar dataKey="Random Forest" fill="#72b7a3" radius={[6, 6, 0, 0]} barSize={28} isAnimationActive animationDuration={850} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full w-full rounded-xl bg-[#f7f6f2]" />
        )}
      </div>
      <p className="mt-3 border-t border-border pt-3 text-xs text-[#4a6157]">{footnote} · Pengujian period-level split penuh per bulan.</p>
    </div>
  );
}
