"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShapDivergingChart } from "@/components/public/shap-diverging-chart";
import {
  CALIBRATED_DATA_FOOTNOTE,
  HERO_SUPPLY_SAMPLE,
  SHAP_OPERATIONAL_SAMPLE,
} from "@/lib/company-profile";

type ShapViewMode = "summary" | "variables";

export function ShapPanelToggle() {
  const prefersReducedMotion = useReducedMotion();
  const [view, setView] = React.useState<ShapViewMode>("summary");

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <ShapDivergingChart variant="dark" />
      </div>

      <div className="space-y-5 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
            Explainable AI (SHAP) dalam bahasa operasional
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
          {(
            [
              { id: "summary", label: "Ringkasan Eksekutif" },
              { id: "variables", label: "Rincian Variabel" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className="relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
              >
                {active ? (
                  <motion.span
                    layoutId="shap-view-toggle"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#c5e87d]"
                  />
                ) : null}
                <span
                  className={
                    active
                      ? "relative z-10 text-[#132a1e]"
                      : "relative z-10 text-[#d4e7df]"
                  }
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {view === "summary" ? (
            <motion.div
              key="summary"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <p className="text-sm leading-[1.65] text-[#d4e7df] sm:text-base">
                Pada {HERO_SUPPLY_SAMPLE.period}, proyeksi blok{" "}
                <strong className="font-mono font-semibold text-white">
                  {HERO_SUPPLY_SAMPLE.blockCode}
                </strong>{" "}
                sebesar{" "}
                <strong className="font-mono text-[#c5e87d]">
                  {HERO_SUPPLY_SAMPLE.predictedTon} ton
                </strong>{" "}
                dibandingkan rata-rata dasar{" "}
                <strong className="font-mono text-white">
                  {HERO_SUPPLY_SAMPLE.baseValueTon} ton
                </strong>
                . Faktor penahan utama adalah{" "}
                <strong className="text-white">Pola Musiman (Januari)</strong>{" "}
                (<span className="font-mono tabular-nums">−8,44 ton</span>) dan{" "}
                <strong className="text-white">
                  Luas Panen Efektif (42,5 ha)
                </strong>{" "}
                (<span className="font-mono tabular-nums">−2,71 ton</span>),
                sementara{" "}
                <strong className="text-white">
                  Umur Tanaman Sawit (11 tahun)
                </strong>{" "}
                mendorong kenaikan (
                <span className="font-mono tabular-nums">+5,00 ton</span>).
              </p>
            </motion.div>
          ) : (
            <motion.ul
              key="variables"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="divide-y divide-white/15 border-y border-white/15 text-sm"
            >
              {SHAP_OPERATIONAL_SAMPLE.map((row) => (
                <li
                  key={row.feature}
                  className="flex items-center justify-between gap-4 py-2.5"
                >
                  <div>
                    <p className="font-medium text-white">{row.feature}</p>
                    <p className="text-xs text-[#a8c8bb]">Nilai: {row.value}</p>
                  </div>
                  <span
                    className={
                      row.shapTon >= 0
                        ? "font-mono text-sm font-semibold tabular-nums text-[#c5e87d]"
                        : "font-mono text-sm font-semibold tabular-nums text-[#e29559]"
                    }
                  >
                    {row.shapTon >= 0 ? "+" : ""}
                    {row.shapTon.toFixed(2).replace(".", ",")} ton
                  </span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <p className="border-t border-white/15 pt-4 text-xs text-[#a8c8bb]">
          {CALIBRATED_DATA_FOOTNOTE}. Nilai SHAP menjelaskan kontribusi
          statistik variabel terhadap prediksi model.
        </p>
      </div>
    </div>
  );
}
