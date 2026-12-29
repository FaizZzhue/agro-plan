"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CascadeModelCard } from "@/constants/public-cards-stage3";

export function CascadeShowcaseDeck({ cards, footnote }: { cards: readonly CascadeModelCard[]; footnote: string }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(cards[0]!.id);
  const [hovered, setHovered] = useState(false);
  const active = cards.find((c) => c.id === activeId) ?? cards[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Stacked Cascade Deck */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="space-y-3 lg:col-span-6"
      >
        {cards.map((card, idx) => {
          const isActive = card.id === active.id;
          return (
            <motion.button
              key={card.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(card.id)}
              animate={reduced ? undefined : {
                x: isActive ? 14 : hovered ? idx * 6 : idx * 3,
                rotate: isActive ? 0 : idx % 2 === 0 ? -1 : 1,
                scale: isActive ? 1.02 : 0.99,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              style={{ backgroundColor: card.bgHex, color: card.textHex }}
              className={`flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-left shadow-sm ring-1 ring-black/10 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87A19] sm:p-6 ${isActive ? "shadow-lg ring-2 ring-[#C87A19]" : ""}`}
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: card.mutedHex }}>{card.tag}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em]">{card.title}</h3>
              </div>
              <div className="text-right">
                <p className="text-[11px]" style={{ color: card.mutedHex }}>{card.primaryMetricLabel}</p>
                <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums">{card.primaryMetricValue}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Synchronized Detail Panel */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl bg-white p-7 shadow-xs sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{active.tag}</span>
              <span className="text-[11px] font-medium text-[#4A6157]">{footnote}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.title}</h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#4A6157] sm:text-base">{active.summary}</p>
            <div className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-4">
              {active.secondaryMetrics.map((m) => (
                <div key={m.label}>
                  <p className="text-[11px] text-[#4A6157]">{m.label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#132A1E] sm:text-base">{m.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-[1.6] text-[#4A6157]">{active.roleNote}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
