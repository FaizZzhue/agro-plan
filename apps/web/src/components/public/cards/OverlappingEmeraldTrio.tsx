"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { EmeraldDivisionItem } from "@/constants/public-cards-stage2";

export function OverlappingEmeraldTrio({ divisions }: { divisions: readonly EmeraldDivisionItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(divisions[0]!.id);
  const active = divisions.find((d) => d.id === activeId) ?? divisions[0]!;

  return (
    <section className="overflow-x-clip bg-[#0D1F16] py-12 text-white lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-9 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
            Struktur tata kelola empat divisi operasional
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#b8d4c8] sm:text-base">
            Klik salah satu panel divisi untuk mengangkatnya ke lapisan depan dan melihat pemisahan wewenang serta ritme pelaporannya.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex gap-3 overflow-x-auto pb-2 lg:col-span-7 lg:flex lg:h-[390px] lg:items-center lg:gap-0 lg:overflow-visible lg:pb-0">
            {divisions.map((div, idx) => {
              const isActive = div.id === active.id;
              return (
                <motion.button
                  key={div.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(div.id)}
                  animate={reduced ? undefined : {
                    y: isActive ? -14 : idx % 2 === 0 ? 6 : 16,
                    scale: isActive ? 1.04 : 0.96,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  style={{ zIndex: isActive ? 30 : 10 + idx }}
                  className={`flex min-h-[260px] w-[220px] shrink-0 flex-col justify-between rounded-3xl border p-6 text-left shadow-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] lg:-ml-6 lg:first:ml-0 lg:h-[340px] lg:flex-1 ${isActive ? "border-[#C6EE74] bg-[#1E4D36] text-white" : "border-white/10 bg-[#132A1E] text-[#dcebe5] hover:bg-[#193829]"}`}
                >
                  <div>
                    <span className="inline-block h-2.5 w-8 rounded-full" style={{ backgroundColor: div.accentHex }} />
                    <p className="mt-4 text-xs font-medium text-[#a8c8bb]">{div.cadence}</p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-white">{div.roleTitle}</h3>
                  </div>
                  <p className="text-xs leading-[1.6] text-[#cde3da]">{div.scope}</p>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">{active.cadence}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-white">{active.roleTitle}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#dcebe5]">{active.boundaries}</p>
                <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm text-[#cde3da]">
                  {active.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6EE74]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
