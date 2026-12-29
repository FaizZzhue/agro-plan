"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CreamMilestoneItem } from "@/constants/public-cards-stage2";

export function EditorialCreamDeck({ milestones }: { milestones: readonly CreamMilestoneItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + milestones.length) % milestones.length);
  const next = () => setActiveIdx((i) => (i + 1) % milestones.length);

  return (
    <section className="overflow-x-clip border-b border-border bg-white py-12 lg:py-16" onKeyDown={(e) => { if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); }}>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Transformasi digital internal bersama AgroPlan
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Telusuri tahapan peralihan perusahaan dari pencatatan terpisah menuju tata kelola berbasis data terpadu.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/operasional/agroplan" className="inline-flex items-center justify-center rounded-full bg-[#132A1E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4D36]">
                Lihat Kinerja &amp; AgroPlan
              </Link>
              <div className="flex items-center gap-2">
                <button type="button" onClick={prev} aria-label="Tahap sebelumnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
                <button type="button" onClick={next} aria-label="Tahap berikutnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-3">
              {milestones.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIdx(idx)}
                    animate={reduced ? undefined : { x: isActive ? 14 : 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className={`block w-full rounded-3xl border p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] ${isActive ? "border-[#132A1E]/25 bg-[#F7F6F2] shadow-md" : "border-black/10 bg-[#FAF9F6] opacity-75 hover:opacity-100"}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{item.phase}</span>
                      <span className="text-xs font-medium text-[#4A6157]">{isActive ? "Aktif" : "Pilih tahap"}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#132A1E]">{item.title}</h3>
                    {isActive ? (
                      <div className="mt-3 space-y-2 border-t border-black/10 pt-3 text-sm leading-[1.65] text-[#4A6157]">
                        <p>{item.summary}</p>
                        <p className="text-xs font-medium text-[#132A1E]">{item.evidence}</p>
                      </div>
                    ) : null}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
