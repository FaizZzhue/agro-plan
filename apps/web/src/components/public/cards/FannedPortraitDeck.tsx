"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlockClusterCard } from "@/constants/public-cards-stage2";

export function FannedPortraitDeck({ clusters }: { clusters: readonly BlockClusterCard[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(1);
  const active = clusters[activeIdx]!;

  const prev = () => setActiveIdx((i) => (i - 1 + clusters.length) % clusters.length);
  const next = () => setActiveIdx((i) => (i + 1) % clusters.length);

  return (
    <section className="overflow-x-clip py-12 lg:py-16" onKeyDown={(e) => { if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); }}>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Pengelompokan 20 blok afdeling anonim
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Pilih kartu klaster umur tanaman (7–22 tahun) untuk melihat karakteristik rotasi panen dan fokus pemeliharaan blok.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prev} aria-label="Klaster sebelumnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={next} aria-label="Klaster berikutnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex gap-3 overflow-x-auto pb-3 lg:relative lg:col-span-7 lg:flex lg:h-[380px] lg:items-center lg:justify-center lg:overflow-visible lg:pb-0">
            {clusters.map((card, idx) => {
              const rel = idx - activeIdx;
              const isActive = idx === activeIdx;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIdx(idx)}
                  animate={reduced ? undefined : {
                    x: rel * 20,
                    y: isActive ? -18 : Math.abs(rel) * 10,
                    rotate: rel * 6,
                    scale: isActive ? 1.06 : 0.94,
                  }}
                  whileHover={reduced ? undefined : { y: isActive ? -22 : -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  style={{ zIndex: isActive ? 30 : 20 - Math.abs(rel) }}
                  className={`relative h-[280px] w-[195px] shrink-0 overflow-hidden rounded-3xl text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] lg:-ml-14 lg:first:ml-0 lg:h-[320px] lg:w-[215px] ${isActive ? "ring-2 ring-[#132A1E]" : ""}`}
                >
                  <Image src={card.imageSrc} alt={card.imageAlt} fill sizes="215px" className="object-cover" style={{ objectPosition: card.objectPosition }} />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/92 via-[#0d1f16]/30 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-block rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold text-[#132A1E]" style={{ backgroundColor: card.accentHex === "#1E4D36" ? "#C6EE74" : card.accentHex }}>
                      {card.blockCount}
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <p className="font-mono text-[11px] text-[#C6EE74]">{card.ageRange}</p>
                    <p className="mt-1 font-display text-base font-semibold leading-tight">{card.clusterCode}</p>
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
                className="rounded-3xl bg-white p-7 shadow-xs sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{active.clusterCode}</span>
                  <span className="font-mono text-xs font-semibold text-[#132A1E]">{active.ageRange} · {active.blockCount}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.title}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#4A6157]">{active.focus}</p>
                <div className="mt-5 border-t border-border pt-4 text-xs text-[#4A6157]">
                  <span className="font-semibold text-[#132A1E]">Siklus Panen:</span> {active.harvestCycle}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
