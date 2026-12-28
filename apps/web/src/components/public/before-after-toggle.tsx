"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const COMPARISON_MODES = {
  manual: {
    label: "Pendekatan Manual",
    headline: "Perkiraan terpisah dan penyesuaian mendadak di lapangan",
    points: [
      "Taksiran panen bulanan bergantung pada rata-rata kasar tanpa rentang ketidakpastian per blok.",
      "Kesalahan pencatatan angka baru terdeteksi setelah laporan bulanan terkompilasi.",
      "Penambahan armada angkut dan tenaga pemanen dilakukan secara reaktif saat panen melonjak.",
    ],
  },
  planned: {
    label: "Terencana Berbasis Data",
    headline: "Proyeksi terukur, validasi awal, dan logistik selaras panen",
    points: [
      "Proyeksi produksi per blok disertai rentang estimasi 80% dan rincian faktor SHAP non-teknis.",
      "Catatan mencurigakan langsung ditandai oleh Isolation Forest untuk ditinjau supervisor sebelum rekap resmi.",
      "Kebutuhan pemanen dan jadwal truk disiapkan lebih awal untuk menekan risiko TBS tertahan di TPH.",
    ],
  },
} as const;

type ModeKey = keyof typeof COMPARISON_MODES;

export function BeforeAfterToggle() {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = React.useState<ModeKey>("planned");
  const current = COMPARISON_MODES[mode];

  return (
    <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#132a1e]">
            Perbandingan Pendekatan Operasional
          </h3>
          <p className="mt-1 text-sm text-[#4a6157]">
            Bandingkan dampak kedisiplinan data terhadap kesiapan panen dan mutu
            pasokan.
          </p>
        </div>

        <div className="inline-flex rounded-full bg-[#f1f5f2] p-1">
          {(["manual", "planned"] as const).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className="relative rounded-full px-4 py-2 text-xs font-semibold transition-colors"
              >
                {active ? (
                  <motion.span
                    layoutId="sustainability-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#132a1e]"
                  />
                ) : null}
                <span
                  className={
                    active
                      ? "relative z-10 text-white"
                      : "relative z-10 text-[#425a4e]"
                  }
                >
                  {COMPARISON_MODES[key].label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-6 border-t border-border pt-6"
        >
          <p className="text-base font-semibold text-[#132a1e]">
            {current.headline}
          </p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {current.points.map((point) => (
              <li
                key={point}
                className={
                  mode === "planned"
                    ? "rounded-2xl bg-[#e9f4ee] p-5 text-sm leading-[1.65] text-[#132a1e]"
                    : "rounded-2xl bg-[#f7f6f2] p-5 text-sm leading-[1.65] text-[#4a6157]"
                }
              >
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
