import { CountUp } from "@/components/motion/count-up";
import type { ModelMetricRow } from "@/types/public";

type ModelMetricsPanelProps = { models: readonly ModelMetricRow[]; footnote: string };

export function ModelMetricsPanel({ models, footnote }: ModelMetricsPanelProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white p-5">
        <div><p className="text-[11px] text-[#4a6157]">R² XGBoost</p><p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]"><CountUp to={0.9621} decimals={4} /></p></div>
        <div className="border-l border-border pl-3"><p className="text-[11px] text-[#4a6157]">RMSE</p><p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]"><CountUp to={4.466} decimals={3} /></p></div>
        <div className="border-l border-border pl-3"><p className="text-[11px] text-[#4a6157]">MAPE</p><p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]"><CountUp to={3.808} decimals={3} suffix="%" /></p></div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-[#f7f6f2] text-xs font-semibold text-[#4a6157]">
            <tr><th className="px-4 py-3">Algoritma</th><th className="px-3 py-3 text-right">MAE</th><th className="px-3 py-3 text-right">RMSE</th><th className="px-3 py-3 text-right">MAPE</th><th className="px-4 py-3 text-right">R²</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {models.map((row) => (
              <tr key={row.algorithm}>
                <td className="px-4 py-3.5"><p className="font-semibold text-[#132a1e]">{row.algorithm}</p><p className="text-xs text-[#4a6157]">{row.role}</p></td>
                <td className="px-3 py-3.5 text-right font-mono tabular-nums">{row.mae.toFixed(3).replace(".", ",")}</td>
                <td className="px-3 py-3.5 text-right font-mono tabular-nums">{row.rmse.toFixed(3).replace(".", ",")}</td>
                <td className="px-3 py-3.5 text-right font-mono tabular-nums">{row.mape.toFixed(3).replace(".", ",")}%</td>
                <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#132a1e]">{row.r2.toFixed(4).replace(".", ",")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-border bg-[#f7f6f2] px-4 py-2.5 text-xs text-[#4a6157]">{footnote} · 713 baris bersih (574 latih, 139 uji kronologis).</p>
      </div>
    </div>
  );
}
