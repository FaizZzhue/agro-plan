"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { SplitFlapModelOption } from "@/constants/public-cards-original";

function FlapTile({ label, value, unit, animKey, reduced }: { label: string; value: string; unit?: string; animKey: string; reduced: boolean }) {
  return (
    <div className="rounded-2xl bg-[#1C2320] p-4 text-white shadow-inner" style={{ perspective: "800px" }}>
      <p className="text-[11px] font-medium text-[#a8c8bb]">{label}</p>
      <div className="relative mt-2 overflow-hidden rounded-xl bg-[#111714] px-3 py-3 text-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={animKey}
            initial={reduced ? false : { rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={reduced ? undefined : { rotateX: -90, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.34, ease: "easeOut" }}
            style={{ transformOrigin: "center" }}
            className="block font-mono text-2xl font-semibold tabular-nums tracking-tight text-[#C6EE74] sm:text-3xl"
          >
            {value}{unit ? <span className="ml-1 text-xs font-normal text-[#dcebe5]">{unit}</span> : null}
          </motion.span>
        </AnimatePresence>
        {/* Horizontal mechanical split-flap seam */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/70" />
      </div>
    </div>
  );
}

export function SplitFlapMetricCard({ models, footnote }: { models: readonly SplitFlapModelOption[]; footnote: string }) {
  const reduced = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<SplitFlapModelOption["id"]>(models[0]!.id);
  const active = models.find((m) => m.id === selectedId) ?? models[0]!;

  return (
    <div className="rounded-3xl bg-[#132A1E] p-6 text-white sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">Papan Metrik Evaluasi</p>
          <p className="mt-0.5 text-xs text-[#b8d4c8]">{active.role}</p>
        </div>
        <div role="tablist" aria-label="Pilih algoritma model" className="inline-flex rounded-full bg-white/10 p-1 text-xs font-semibold">
          {models.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={m.id === active.id}
              onClick={() => setSelectedId(m.id)}
              className={`rounded-full px-3.5 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] ${m.id === active.id ? "bg-[#C6EE74] text-[#132A1E]" : "text-[#dcebe5] hover:text-white"}`}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <FlapTile label="Akurasi Varian (R²)" value={active.r2} animKey={`${active.id}-r2`} reduced={reduced} />
        <FlapTile label="RMSE Uji" value={active.rmse} unit="ton" animKey={`${active.id}-rmse`} reduced={reduced} />
        <FlapTile label="MAPE Uji" value={active.mape} animKey={`${active.id}-mape`} reduced={reduced} />
      </div>

      <p className="mt-4 text-xs leading-[1.6] text-[#cde3da]">{active.note}</p>
      <p className="mt-3 border-t border-white/15 pt-3 text-[11px] text-[#a8c8bb]">{footnote}</p>
    </div>
  );
}
