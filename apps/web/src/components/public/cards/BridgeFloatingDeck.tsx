"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { BridgeRoadmapItem } from "@/constants/public-cards-stage3";

export function BridgeFloatingDeck({ items }: { items: readonly BridgeRoadmapItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(items[0]!.id);
  const active = items.find((i) => i.id === activeId) ?? items[0]!;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 14);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 10);
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="relative overflow-x-clip bg-gradient-to-b from-[#F7F6F2] via-[#F7F6F2] via-45% to-[#0D1F16] to-45% py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Peta jalan penguatan operasional tahap berikutnya
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A6157]">
              Pilih modul rencana pengembangan di sekitar kartu utama untuk meninjau cakupan integrasi pencatatan harian.
            </p>
          </div>
          <Link href="/kemitraan" className="inline-flex w-fit items-center justify-center rounded-full bg-[#132A1E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4D36]">
            Diskusikan Kebutuhan PKS
          </Link>
        </div>

        {/* 3 Floating Selector Mini-Cards */}
        <motion.div style={reduced ? undefined : { x: sx, y: sy }} className="mb-5 grid gap-3 sm:grid-cols-3">
          {items.map((item) => {
            const isActive = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(item.id)}
                className={`rounded-2xl border p-4 text-left shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] ${isActive ? "border-[#132A1E] bg-[#132A1E] text-white" : "border-black/10 bg-white text-[#132A1E] hover:border-[#1E4D36]"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.accentHex }} />
                  <span className={`font-mono text-[11px] ${isActive ? "text-[#C6EE74]" : "text-[#4A6157]"}`}>{item.statusLabel}</span>
                </div>
                <p className="mt-2 font-display text-base font-semibold leading-snug">{item.shortLabel}</p>
              </button>
            );
          })}
        </motion.div>

        {/* Central Framed Bridge Card */}
        <div className="rounded-[2rem] border border-white/15 bg-[#132A1E] p-7 text-white shadow-2xl sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">{active.statusLabel}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">{active.title}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#cde3da] sm:text-base">{active.summary}</p>
                <div className="mt-6 inline-block border-t border-white/15 pt-4">
                  <p className="text-xs text-[#a8c8bb]">{active.metricLabel}</p>
                  <p className="mt-1 font-mono text-base font-semibold text-[#C6EE74]">{active.metricValue}</p>
                </div>
              </div>
              <ul className="space-y-3 border-t border-white/15 pt-5 text-sm text-[#dcebe5] lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {active.keyOutputs.map((out) => (
                  <li key={out} className="flex items-start gap-2.5 leading-[1.6]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: active.accentHex }} />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
