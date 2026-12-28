"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ComparisonMode } from "@/types/public";

type BeforeAfterToggleProps = { modes: Record<"manual" | "planned", ComparisonMode> };

export function BeforeAfterToggle({ modes }: BeforeAfterToggleProps) {
  const reduced = useReducedMotion();
  const [mode, setMode] = React.useState<"manual" | "planned">("planned");
  const current = modes[mode];

  return (
    <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#132a1e]">Perbandingan Pendekatan Operasional</h3>
          <p className="mt-1 text-sm text-[#4a6157]">Bandingkan dampak kedisiplinan data terhadap kesiapan panen dan mutu pasokan.</p>
        </div>
        <div className="inline-flex rounded-full bg-[#f1f5f2] p-1">
          {(["manual", "planned"] as const).map((key) => {
            const active = mode === key;
            return (
              <button key={key} type="button" onClick={() => setMode(key)} className="relative rounded-full px-4 py-2 text-xs font-semibold">
                {active ? <motion.span layoutId="sustainability-mode-pill" transition={{ type: "spring", stiffness: 360, damping: 30 }} className="absolute inset-0 rounded-full bg-[#132a1e]" /> : null}
                <span className={active ? "relative z-10 text-white" : "relative z-10 text-[#425a4e]"}>{modes[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-6 border-t border-border pt-6">
          <p className="text-base font-semibold text-[#132a1e]">{current.headline}</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {current.points.map((point) => (
              <li key={point} className={mode === "planned" ? "rounded-2xl bg-[#e9f4ee] p-5 text-sm leading-[1.65] text-[#132a1e]" : "rounded-2xl bg-[#f7f6f2] p-5 text-sm leading-[1.65] text-[#4a6157]"}>{point}</li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
