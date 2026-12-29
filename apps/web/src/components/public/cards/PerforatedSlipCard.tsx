"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PERFORATED_AFD1_SLIP } from "@/constants/public-cards-original";

export function PerforatedSlipCard({ footnote }: { footnote: string }) {
  const reduced = Boolean(useReducedMotion());
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div
      whileHover={reduced ? undefined : { y: -4, rotate: -0.4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm"
    >
      {/* Top Ticket Stub */}
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">Tiket Proyeksi Blok</p>
            <h3 className="mt-1 font-mono text-2xl font-semibold text-[#132A1E]">{PERFORATED_AFD1_SLIP.blockCode}</h3>
          </div>
          <span className="font-mono text-xs font-medium text-[#4A6157]">{PERFORATED_AFD1_SLIP.period}</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 tabular-nums">
          <div>
            <p className="text-[11px] text-[#4A6157]">Prediksi TBS</p>
            <p className="mt-0.5 font-mono text-xl font-semibold text-[#132A1E] sm:text-2xl">{PERFORATED_AFD1_SLIP.predictedTon} t</p>
          </div>
          <div>
            <p className="text-[11px] text-[#4A6157]">Rentang 80%</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[#132A1E] sm:text-base">{PERFORATED_AFD1_SLIP.rangeTon} t</p>
          </div>
          <div>
            <p className="text-[11px] text-[#4A6157]">Nilai Dasar</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[#4A6157] sm:text-base">{PERFORATED_AFD1_SLIP.baseValueTon} t</p>
          </div>
        </div>
      </div>

      {/* Perforation Line + Side Semicircle Notches Matching #F7F6F2 Section Background */}
      <div className="relative flex items-center">
        <span aria-hidden="true" className="h-6 w-3 rounded-r-full bg-[#f7f6f2] ring-1 ring-inset ring-black/10" />
        <div className="mx-2 flex-1 border-t-2 border-dashed border-black/15" />
        <span aria-hidden="true" className="h-6 w-3 rounded-l-full bg-[#f7f6f2] ring-1 ring-inset ring-black/10" />
      </div>

      {/* Bottom Tear-off SHAP Breakdown */}
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[#132A1E]">3 Kontributor Utama SHAP</p>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((p) => !p)}
            className="rounded-full bg-[#F7F6F2] px-3 py-1 text-xs font-semibold text-[#132A1E] hover:bg-[#EDE8DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
          >
            {expanded ? "Sembunyikan Rincian" : "Buka Rincian SHAP"}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2.5 text-sm">
                {PERFORATED_AFD1_SLIP.factors.map((f) => (
                  <li key={f.label} className="flex items-center justify-between gap-2 rounded-xl bg-[#F7F6F2] px-3.5 py-2.5">
                    <div>
                      <p className="font-medium text-[#132A1E]">{f.label}</p>
                      <p className="font-mono text-[11px] text-[#4A6157]">{f.value}</p>
                    </div>
                    <span className={`font-mono text-sm font-semibold tabular-nums ${f.positive ? "text-[#1E4D36]" : "text-[#C87A19]"}`}>
                      {f.impact}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-[1.6] text-[#4A6157]">{PERFORATED_AFD1_SLIP.extraVariablesNote}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <p className="mt-4 border-t border-black/10 pt-3 text-[11px] font-medium text-[#4A6157]">{footnote}</p>
      </div>
    </motion.div>
  );
}
