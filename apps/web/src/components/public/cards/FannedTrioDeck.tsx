"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { FannedSchemeItem } from "@/constants/public-cards-stage4";

export function FannedTrioDeck({ schemes }: { schemes: readonly FannedSchemeItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [centerIdx, setCenterIdx] = useState(0);

  const leftIdx = (centerIdx + 2) % schemes.length;
  const rightIdx = (centerIdx + 1) % schemes.length;
  const slots = [
    { item: schemes[leftIdx]!, pos: "left" as const, idx: leftIdx },
    { item: schemes[centerIdx]!, pos: "center" as const, idx: centerIdx },
    { item: schemes[rightIdx]!, pos: "right" as const, idx: rightIdx },
  ];
  const active = schemes[centerIdx]!;

  return (
    <div className="space-y-8 overflow-x-clip">
      <div className="grid gap-4 lg:grid-cols-3 lg:items-center lg:gap-5">
        {slots.map(({ item, pos, idx }) => {
          const isCenter = pos === "center";
          const rotate = pos === "left" ? -3 : pos === "right" ? 3 : 0;
          return (
            <motion.button
              key={item.id}
              type="button"
              layout={!reduced}
              aria-pressed={isCenter}
              onClick={() => setCenterIdx(idx)}
              animate={reduced ? undefined : { rotate, y: isCenter ? -10 : 6, scale: isCenter ? 1.03 : 0.97 }}
              whileHover={reduced ? undefined : { y: isCenter ? -12 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              style={{ backgroundColor: item.bgHex, color: item.textHex }}
              className={`flex flex-col justify-between rounded-3xl p-7 text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] ${isCenter ? "min-h-[290px] shadow-xl ring-2 ring-[#132A1E]" : "min-h-[250px] opacity-85 hover:opacity-100"}`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: item.mutedHex }}>{item.tag}</span>
              <div className="mt-6">
                <h3 className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.6]" style={{ color: item.mutedHex }}>{item.shortPitch}</p>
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
          className="grid gap-6 rounded-3xl bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">Rincian Skema · {active.tag}</p>
            <h4 className="mt-1.5 font-display text-xl font-semibold text-[#132A1E]">{active.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-[#4A6157]">
              {active.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4D36]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-border pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <p className="text-xs font-semibold text-[#132A1E]">Alur Awal Kemitraan</p>
            <p className="mt-1.5 text-sm leading-[1.65] text-[#4A6157]">{active.initialFlow}</p>
            <a href="#formulir-kemitraan" className="mt-5 inline-flex items-center justify-center rounded-full bg-[#132A1E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4D36]">
              Ajukan Kemitraan
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
