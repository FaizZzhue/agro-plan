"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PinnedTraceCard, PinnedTraceMode } from "@/constants/public-cards-stage4";

export function PinnedFloatCards({ cards }: { cards: readonly PinnedTraceCard[] }) {
  const reduced = Boolean(useReducedMotion());
  const [mode, setMode] = useState<PinnedTraceMode>("sumber");
  const modeCards = cards.filter((c) => c.mode === mode);
  const [selectedId, setSelectedId] = useState(modeCards[0]!.id);
  const active = modeCards.find((c) => c.id === selectedId) ?? modeCards[0]!;

  function handleModeSwitch(next: PinnedTraceMode) {
    setMode(next);
    const first = cards.find((c) => c.mode === next);
    if (first) setSelectedId(first.id);
  }

  return (
    <div className="overflow-x-clip rounded-[2rem] bg-[#132A1E] p-6 text-white sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            Ketertelusuran blok &amp; etika analitik
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#b8d4c8]">
            Ganti fokus alur di samping lalu klik kartu foto untuk menelusuri langkah ketertelusuran dari blok anonim hingga PKS.
          </p>
        </div>
        <div role="group" aria-label="Pilih alur ketertelusuran" className="relative inline-flex w-fit rounded-full bg-white/10 p-1 text-xs font-semibold">
          {([{ key: "sumber", label: "Sumber TBS" }, { key: "etika", label: "Etika Analitik" }] as const).map((opt) => (
            <button key={opt.key} type="button" aria-pressed={mode === opt.key} onClick={() => handleModeSwitch(opt.key)} className={`relative z-10 rounded-full px-4 py-1.5 transition-colors ${mode === opt.key ? "text-[#132A1E]" : "text-[#dcebe5]"}`}>
              {mode === opt.key ? <motion.span layoutId="traceModePill" transition={{ duration: reduced ? 0 : 0.22 }} className="absolute inset-0 -z-10 rounded-full bg-[#C6EE74]" /> : null}
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {modeCards.map((card) => {
            const isSelected = card.id === active.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(card.id)}
                animate={reduced ? undefined : { rotate: isSelected ? 0 : card.rotateDeg, y: isSelected ? -6 : 0 }}
                whileHover={reduced ? undefined : { rotate: 0, y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`group relative overflow-hidden rounded-3xl text-left shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] ${isSelected ? "ring-2 ring-[#C6EE74]" : "opacity-85 hover:opacity-100"}`}
              >
                <div className="relative h-64 w-full">
                  <Image src={card.imageSrc} alt={card.imageAlt} fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: card.objectPosition }} />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/92 via-[#0d1f16]/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#132A1E] shadow-sm">{card.pillLabel}</span>
                  <div className="absolute inset-x-5 bottom-5">
                    <h4 className="font-display text-lg font-semibold leading-snug text-white">{card.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#cde3da]">{card.summary}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">Jejak Langkah · {active.pillLabel}</p>
              <h4 className="mt-1.5 font-display text-xl font-semibold text-white">{active.title}</h4>
              <ol className="mt-5 space-y-3 border-l border-white/20 pl-4 text-sm text-[#dcebe5]">
                {active.trail.map((step) => (
                  <li key={step} className="relative leading-[1.6]">
                    <span className="absolute -left-[21px] top-2 h-2 w-2 rounded-full bg-[#C6EE74]" />
                    {step}
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
