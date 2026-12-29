"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShapDivergingChart } from "@/components/charts/shap-diverging-chart";
import { formatSignedTon } from "@/lib/format-number";
import type { ShapDatum } from "@/types/public";

type ShapPanelToggleProps = {
  data: readonly ShapDatum[];
  blockCode: string;
  period: string;
  baseValueTon: string;
  predictedTon: string;
  footnote: string;
};

export function ShapPanelToggle({ data, blockCode, period, baseValueTon, predictedTon, footnote }: ShapPanelToggleProps) {
  const reduced = useReducedMotion();
  const [view, setView] = React.useState<"summary" | "variables">("summary");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <ShapDivergingChart data={data} blockCode={blockCode} period={period} baseValueTon={baseValueTon} predictedTon={predictedTon} footnote={footnote} variant="dark" />
      </div>
      <div className="space-y-5 lg:col-span-5">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">Explainable AI (SHAP) dalam bahasa operasional</h2>
        <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
          {([{ id: "summary", label: "Ringkasan Eksekutif" }, { id: "variables", label: "Rincian Variabel" }] as const).map((tab) => {
            const active = view === tab.id;
            return (
              <button key={tab.id} type="button" onClick={() => setView(tab.id)} className="relative rounded-full px-3.5 py-1.5 text-xs font-semibold">
                {active ? <motion.span layoutId="shap-view-toggle" transition={{ type: "spring", stiffness: 360, damping: 30 }} className="absolute inset-0 rounded-full bg-[#c5e87d]" /> : null}
                <span className={active ? "relative z-10 text-[#132a1e]" : "relative z-10 text-[#d4e7df]"}>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {view === "summary" ? (
            <motion.p key="summary" initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="text-sm leading-[1.65] text-[#d4e7df] sm:text-base">
              Pada {period}, proyeksi blok <strong className="font-mono text-white">{blockCode}</strong> sebesar <strong className="font-mono text-[#c5e87d]">{predictedTon} ton</strong> dari dasar <strong className="font-mono text-white">{baseValueTon} ton</strong>. Faktor penahan utama adalah <strong className="text-white">Pola Musiman (Januari)</strong> (<span className="font-mono tabular-nums">−8,44 ton</span>) dan <strong className="text-white">Luas Panen Efektif (42,5 ha)</strong> (<span className="font-mono tabular-nums">−2,71 ton</span>), sedangkan <strong className="text-white">Umur Tanaman Sawit (11 tahun)</strong> mendorong kenaikan (<span className="font-mono tabular-nums">+5,00 ton</span>).
            </motion.p>
          ) : (
            <motion.ul key="variables" initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="divide-y divide-white/15 border-y border-white/15 text-sm">
              {data.map((row) => (
                <li key={row.feature} className="flex items-center justify-between gap-4 py-2.5">
                  <div><p className="font-medium text-white">{row.feature}</p><p className="text-xs text-[#a8c8bb]">Nilai: {row.value}</p></div>
                  <span className={row.shapTon >= 0 ? "font-mono text-sm font-semibold tabular-nums text-[#c5e87d]" : "font-mono text-sm font-semibold tabular-nums text-[#e29559]"}>{formatSignedTon(row.shapTon)}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <p className="border-t border-white/15 pt-4 text-xs text-[#a8c8bb]">{footnote}. Nilai SHAP menjelaskan kontribusi statistik variabel terhadap prediksi model.</p>
      </div>
    </div>
  );
}
