"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { IsometricStepItem } from "@/constants/public-cards-data";

export function IsometricAxisDeck({ steps }: { steps: readonly IsometricStepItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);
  const active = steps[activeIdx]!;

  const prev = () => setActiveIdx((i) => (i - 1 + steps.length) % steps.length);
  const next = () => setActiveIdx((i) => (i + 1) % steps.length);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  }

  return (
    <section className="overflow-x-clip border-y border-border bg-white py-12 lg:py-16" onKeyDown={handleKeyDown}>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Rantai nilai terukur dari pemeliharaan kebun hingga PKS mitra
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Pilih kartu diagonal untuk meninjau parameter yang dipantau, divisi penanggung jawab, dan keluaran tiap tahap.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prev} aria-label="Tahap sebelumnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] transition-colors hover:bg-[#132A1E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Tahap berikutnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] transition-colors hover:bg-[#132A1E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Diagonal Isometric Stack (Desktop) / Horizontal Snap (Mobile) */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:relative lg:col-span-6 lg:block lg:h-[380px] lg:overflow-visible lg:pb-0">
            {steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              const offsetX = idx * 46;
              const offsetY = idx * 24;
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  animate={reduced ? undefined : { x: isActive ? 14 : 0, y: isActive ? -14 : 0, scale: isActive ? 1.03 : 1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  style={{
                    backgroundColor: step.bgHex,
                    color: step.textHex,
                    left: `${offsetX}px`,
                    top: `${offsetY}px`,
                    zIndex: isActive ? 30 : 10 + idx,
                  }}
                  className="flex min-w-[230px] shrink-0 flex-col justify-between rounded-3xl p-5 text-left shadow-md ring-1 ring-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87A19] lg:absolute lg:h-[245px] lg:w-[270px] lg:-skew-y-3"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: step.mutedHex }}>{step.label}</span>
                  <div className="mt-6">
                    <p className="font-display text-lg font-semibold leading-snug tracking-[-0.02em]">{step.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: step.mutedHex }}>{step.division}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl bg-[#F7F6F2] p-7 sm:p-9"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{active.label}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.title}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#4A6157] sm:text-base">{active.summary}</p>
                <dl className="mt-6 grid gap-4 border-t border-black/10 pt-5 sm:grid-cols-3">
                  <div><dt className="text-xs font-medium text-[#4A6157]">Parameter Dipantau</dt><dd className="mt-1 text-sm font-medium text-[#132A1E]">{active.monitoredParams}</dd></div>
                  <div><dt className="text-xs font-medium text-[#4A6157]">Divisi Pengampu</dt><dd className="mt-1 text-sm font-medium text-[#132A1E]">{active.division}</dd></div>
                  <div><dt className="text-xs font-medium text-[#4A6157]">Keluaran Utama</dt><dd className="mt-1 text-sm font-medium text-[#132A1E]">{active.output}</dd></div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
