"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { OrbitalFactorItem } from "@/constants/public-cards-stage2";

export function OrbitalRingGallery({ factors }: { factors: readonly OrbitalFactorItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);
  const active = factors[activeIdx]!;

  const prev = () => setActiveIdx((i) => (i - 1 + factors.length) % factors.length);
  const next = () => setActiveIdx((i) => (i + 1) % factors.length);

  return (
    <section className="overflow-x-clip bg-[#0D1F16] py-12 text-white lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              Ekosistem variabel pendukung panen AgroPlan
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#b8d4c8] sm:text-base">
              Pilih simpul pada orbit untuk melihat bagaimana faktor iklim, agronomi, sumber daya, dan audit data saling terhubung.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prev} aria-label="Putar orbit ke kiri" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-[#C6EE74] hover:text-[#132A1E]"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={next} aria-label="Putar orbit ke kanan" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-[#C6EE74] hover:text-[#132A1E]"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Desktop Orbital Ring */}
          <div className="relative mx-auto hidden h-[400px] w-[400px] items-center justify-center lg:col-span-6 lg:flex">
            <div aria-hidden="true" className="absolute inset-8 rounded-full border border-dashed border-white/15" />
            <div aria-hidden="true" className="absolute inset-24 rounded-full border border-white/10" />
            <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/15 bg-[#132A1E] text-center shadow-xl">
              <Image src="/images/agroplan-logo.webp" alt="Poros AgroPlan" width={40} height={40} className="h-10 w-10 object-contain" />
              <span className="mt-1 text-[11px] font-semibold tracking-tight text-[#C6EE74]">AgroPlan</span>
            </div>

            {factors.map((factor, idx) => {
              const angleDeg = (idx - activeIdx) * (360 / factors.length) - 90;
              const rad = (angleDeg * Math.PI) / 180;
              const radius = 156;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              const isActive = idx === activeIdx;

              return (
                <motion.button
                  key={factor.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIdx(idx)}
                  animate={reduced ? { x, y } : { x, y, scale: isActive ? 1.12 : 0.96 }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className={`absolute z-20 flex w-[124px] flex-col items-center rounded-2xl border px-3 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] ${isActive ? "border-[#C6EE74] bg-[#C6EE74] text-[#132A1E] shadow-lg" : "border-white/15 bg-[#132A1E] text-white hover:border-white/35"}`}
                >
                  <span className="text-xs font-semibold leading-tight">{factor.shortLabel}</span>
                  <span className={`mt-0.5 font-mono text-[10px] ${isActive ? "text-[#132A1E]/80" : "text-[#a8c8bb]"}`}>{factor.metric}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Horizontal Snap Fallback */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 lg:hidden">
            {factors.map((factor, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button key={factor.id} type="button" aria-pressed={isActive} onClick={() => setActiveIdx(idx)} className={`shrink-0 rounded-2xl border px-4 py-3 text-left ${isActive ? "border-[#C6EE74] bg-[#C6EE74] text-[#132A1E]" : "border-white/15 bg-[#132A1E] text-white"}`}>
                  <p className="text-xs font-semibold">{factor.shortLabel}</p>
                  <p className="mt-0.5 font-mono text-[10px] opacity-80">{factor.metric}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">{active.category}</span>
                  <span className="font-mono text-xs font-semibold text-[#dcebe5]">{active.metric}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-white">{active.title}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#cde3da] sm:text-base">{active.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
