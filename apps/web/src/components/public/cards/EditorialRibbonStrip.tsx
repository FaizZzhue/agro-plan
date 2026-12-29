"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { RibbonRitualItem } from "@/constants/public-cards-stage4";

export function EditorialRibbonStrip({ rituals }: { rituals: readonly RibbonRitualItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(rituals[0]!.id);
  const active = rituals.find((r) => r.id === activeId) ?? rituals[0]!;

  return (
    <div className="space-y-6">
      <div className="flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
        {rituals.map((item) => {
          const isActive = item.id === active.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(item.id)}
              whileHover={reduced ? undefined : { y: -4 }}
              style={{ backgroundColor: item.bgHex, color: item.textHex }}
              className={`flex min-h-[210px] w-[225px] shrink-0 flex-col justify-between rounded-3xl p-5 text-left transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] lg:w-auto ${isActive ? "shadow-lg ring-2 ring-[#132A1E]" : "opacity-85 hover:opacity-100"}`}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: item.mutedHex }}>{item.shortTag}</span>
              <div className="mt-5">
                <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-[1.55]" style={{ color: item.mutedHex }}>{item.summary}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid gap-6 rounded-3xl bg-[#F7F6F2] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{active.shortTag}</p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.title}</h3>
            <p className="mt-2.5 text-sm leading-[1.65] text-[#4A6157]">{active.technicalNote}</p>
          </div>
          <div className="border-t border-black/10 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#132A1E]">Indikator Pemantauan</p>
            <ul className="mt-3 space-y-2 text-sm text-[#4A6157]">
              {active.indicators.map((ind) => (
                <li key={ind} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4D36]" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
