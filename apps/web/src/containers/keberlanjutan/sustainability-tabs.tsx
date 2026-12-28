"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import type { SustainabilityPractice } from "@/types/public";

type SustainabilityTabsProps = { practices: readonly SustainabilityPractice[] };

export function SustainabilityTabs({ practices }: SustainabilityTabsProps) {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = React.useState(practices[0]?.id ?? "");
  const current = practices.find((p) => p.id === activeId) ?? practices[0];
  if (!current) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div role="tablist" aria-label="Praktik agronomi dan keberlanjutan" className="flex flex-col gap-2 lg:col-span-4">
        {practices.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button key={item.id} type="button" role="tab" aria-selected={isActive} onClick={() => setActiveId(item.id)} className="relative rounded-2xl px-5 py-4 text-left">
              {isActive ? <motion.span layoutId="sustainability-tab-bg" transition={{ type: "spring", stiffness: 360, damping: 30 }} className="absolute inset-0 rounded-2xl bg-[#132a1e]" /> : null}
              <span className={isActive ? "relative z-10 block text-sm font-semibold text-white" : "relative z-10 block text-sm font-medium text-[#4a6157] hover:text-[#132a1e]"}>{item.title}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div key={current.id} initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="rounded-3xl bg-[#f7f6f2] p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132a1e]">{current.title}</h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#425a4e] sm:text-base">{current.summary}</p>
            <ul className="mt-5 space-y-3 border-t border-border pt-5">
              {current.practices.map((practice) => (
                <li key={practice} className="flex items-start gap-3 text-sm leading-[1.65] text-[#132a1e]"><Check className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]" aria-hidden="true" /><span>{practice}</span></li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
