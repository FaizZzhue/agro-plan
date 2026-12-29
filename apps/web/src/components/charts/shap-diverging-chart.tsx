"use client";

import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatSignedTon } from "@/lib/format-number";
import type { ShapDatum } from "@/types/public";

type ShapDivergingChartProps = {
  data: readonly ShapDatum[];
  blockCode: string;
  period: string;
  baseValueTon: string;
  predictedTon: string;
  footnote: string;
  variant?: "light" | "dark";
};

export function ShapDivergingChart({ data, blockCode, period, baseValueTon, predictedTon, footnote, variant = "light" }: ShapDivergingChartProps) {
  const isDark = variant === "dark";
  const rows = [...data];

  return (
    <div className={isDark ? "rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6" : "rounded-2xl border border-border bg-white p-5 sm:p-6"}>
      <div className={isDark ? "flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-4" : "flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4"}>
        <div>
          <p className={isDark ? "text-xs font-semibold text-[#c5e87d]" : "text-xs font-semibold text-[#1e4d36]"}>Explainable AI (SHAP) · <span className="font-mono">{blockCode}</span></p>
          <h3 className={isDark ? "mt-1 text-base font-semibold text-white" : "mt-1 text-base font-semibold text-foreground"}>Kontribusi Variabel terhadap Proyeksi {period}</h3>
          <p className={isDark ? "mt-1 text-xs text-[#b8d4c8]" : "mt-1 text-xs text-muted-foreground"}>
            Dasar: <span className="font-mono font-semibold">{baseValueTon} ton</span> → Proyeksi: <span className={isDark ? "font-mono font-semibold text-[#c5e87d]" : "font-mono font-semibold text-[#132a1e]"}>{predictedTon} ton</span>
          </p>
        </div>
        <span className={isDark ? "text-[11px] font-medium text-[#b8d4c8]" : "text-[11px] font-medium text-muted-foreground"}>{footnote}</span>
      </div>

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} layout="vertical" margin={{ top: 8, right: 20, left: 12, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.12)" : "#e4ece9"} horizontal={false} />
            <XAxis type="number" domain={[-10, 7]} tickFormatter={(v: number) => `${v > 0 ? "+" : ""}${v}`} tick={{ fontSize: 12, fill: isDark ? "#b8d4c8" : "#5c706a" }} />
            <YAxis type="category" dataKey="feature" width={154} tick={{ fontSize: 12, fill: isDark ? "#f0f7f4" : "#1a2b27" }} />
            <ReferenceLine x={0} stroke={isDark ? "#c5e87d" : "#132a1e"} strokeWidth={1.5} />
            <Tooltip formatter={(v: unknown) => [formatSignedTon(Number(v)), "Kontribusi SHAP"]} contentStyle={{ borderRadius: "12px", border: isDark ? "1px solid rgba(255,255,255,0.18)" : "1px solid #e4ece9", backgroundColor: isDark ? "#132a1e" : "#ffffff", color: isDark ? "#ffffff" : "#132a1e", fontSize: "12px" }} />
            <Bar dataKey="shapTon" radius={[6, 6, 6, 6]} barSize={22}>
              {rows.map((entry) => (
                <Cell key={entry.feature} fill={entry.shapTon >= 0 ? (isDark ? "#c5e87d" : "#14967f") : (isDark ? "#e29559" : "#c87a19")} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={isDark ? "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs text-[#b8d4c8]" : "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground"}>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5"><span className={isDark ? "h-2.5 w-2.5 rounded-full bg-[#c5e87d]" : "h-2.5 w-2.5 rounded-full bg-[#14967f]"} />Mendorong kenaikan</span>
          <span className="inline-flex items-center gap-1.5"><span className={isDark ? "h-2.5 w-2.5 rounded-full bg-[#e29559]" : "h-2.5 w-2.5 rounded-full bg-[#c87a19]"} />Menahan proyeksi</span>
        </div>
        <span>{footnote}</span>
      </div>
    </div>
  );
}
