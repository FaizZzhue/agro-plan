"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { TopographySiteItem } from "@/constants/public-cards-original";

export function TopographyCrosshairCard({ sites }: { sites: readonly TopographySiteItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(sites[0]!.id);
  const [inside, setInside] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 32 });
  const y = useSpring(rawY, { stiffness: 320, damping: 32 });

  const active = sites.find((s) => s.id === activeId) ?? sites[0]!;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  }

  return (
    <section className="overflow-x-clip border-b border-border bg-white py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
            Pengawasan spasial 20 blok afdeling
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
            Arahkan kursor pada bidang survei atau pilih titik afdeling untuk meninjau sebaran blok dan fokus pengawasan operasional.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div
            onMouseMove={handleMove}
            onMouseEnter={() => setInside(true)}
            onMouseLeave={() => setInside(false)}
            className="relative h-[340px] overflow-hidden rounded-3xl bg-[#132A1E] text-white sm:h-[380px] lg:col-span-7"
          >
            {/* Topographic contour hairlines */}
            <svg viewBox="0 0 600 380" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-20">
              <path d="M-20 80 Q 150 40, 320 110 T 620 90" fill="none" stroke="#C6EE74" strokeWidth="1" />
              <path d="M-20 170 Q 180 120, 360 190 T 620 165" fill="none" stroke="#C6EE74" strokeWidth="1" />
              <path d="M-20 265 Q 200 220, 380 285 T 620 250" fill="none" stroke="#C6EE74" strokeWidth="1" />
              <path d="M-20 340 Q 220 300, 410 350 T 620 325" fill="none" stroke="#C6EE74" strokeWidth="1" />
            </svg>

            {/* Four Survey Corner Crop Marks */}
            <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-[#C6EE74]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t-2 border-r-2 border-[#C6EE74]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#C6EE74]/70" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-[#C6EE74]/70" />

            {/* Live Pointer Crosshair X/Y */}
            {!reduced && inside ? (
              <>
                <motion.div aria-hidden="true" style={{ x }} className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[#C6EE74]/45" />
                <motion.div aria-hidden="true" style={{ y }} className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C6EE74]/45" />
              </>
            ) : null}

            {sites.map((site) => {
              const isSelected = site.id === active.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(site.id)}
                  style={{ left: `${site.xPct}%`, top: `${site.yPct}%` }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] ${isSelected ? "scale-110 border-[#C6EE74] bg-[#C6EE74] text-[#132A1E] shadow-lg" : "border-white/30 bg-[#0D1F16]/90 text-white hover:border-[#C6EE74]"}`}
                >
                  {site.code} · {site.blocks} Blok
                </button>
              );
            })}

            <div className="pointer-events-none absolute right-5 bottom-5 font-mono text-[11px] text-[#a8c8bb]">
              GRID SURVEI · 20 BLOK ANONIM
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#F7F6F2] p-7 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold text-[#1E4D36]">{active.code} · {active.blocks} BLOK AKTIF</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.afdeling}</h3>
              <p className="mt-3 text-sm leading-[1.65] text-[#4A6157]">{active.note}</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-black/10 pt-5 tabular-nums">
              <div><p className="text-xs text-[#4A6157]">Rentang Umur</p><p className="mt-1 font-mono text-lg font-semibold text-[#132A1E]">{active.ageRange}</p></div>
              <div><p className="text-xs text-[#4A6157]">Cakupan Blok</p><p className="mt-1 font-mono text-lg font-semibold text-[#132A1E]">{active.blocks} Blok</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
