"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ArcPrincipleItem } from "@/constants/public-cards-stage2";

export function CurvedArcFan({ items }: { items: readonly ArcPrincipleItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(2);
  const active = items[activeIdx]!;

  const prev = () => setActiveIdx((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIdx((i) => (i + 1) % items.length);

  return (
    <section className="overflow-x-clip py-12 lg:py-16" onKeyDown={(e) => { if (e.key === "ArrowLeft") prev(); if (e.key === "ArrowRight") next(); }}>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Nilai inti &amp; prinsip kerja perusahaan
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Pilih atau geser kartu pada busur untuk menelaah prinsip operasional yang kami pegang di setiap blok.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prev} aria-label="Prinsip sebelumnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" onClick={next} aria-label="Prinsip berikutnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        </div>

        {/* Desktop Curved Fan Arc / Mobile Horizontal Snap */}
        <motion.div
          drag={reduced ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => { if (info.offset.x < -45) next(); if (info.offset.x > 45) prev(); }}
          className="flex gap-3 overflow-x-auto pb-4 lg:relative lg:flex lg:h-[360px] lg:items-center lg:justify-center lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {items.map((item, idx) => {
            const rel = idx - activeIdx;
            const absRel = Math.abs(rel);
            const isActive = idx === activeIdx;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIdx(idx)}
                animate={reduced ? undefined : {
                  y: absRel * absRel * 16,
                  rotate: rel * 7,
                  scale: isActive ? 1.07 : Math.max(0.88, 1 - absRel * 0.06),
                  opacity: isActive ? 1 : Math.max(0.65, 1 - absRel * 0.14),
                }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                style={{ zIndex: 20 - absRel }}
                className={`group relative h-[260px] w-[200px] shrink-0 overflow-hidden rounded-3xl text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] lg:h-[290px] lg:w-[220px] ${isActive ? "ring-2 ring-[#132A1E] shadow-xl" : ""}`}
              >
                <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="220px" className="object-cover" style={{ objectPosition: item.objectPosition }} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#0d1f16]/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6EE74]">{item.tag}</p>
                  <p className="mt-1 font-display text-base font-semibold leading-tight">{item.title}</p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-6 grid max-w-4xl gap-5 rounded-3xl bg-white p-6 text-left shadow-xs sm:p-8 md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{active.tag}</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">{active.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4A6157]">{active.summary}</p>
            </div>
            <div className="border-t border-border pt-4 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <p className="text-xs font-semibold text-[#132A1E]">Penerapan di Lapangan</p>
              <p className="mt-1.5 text-sm leading-[1.65] text-[#4A6157]">{active.practice}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
