"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { ARCHED_QUALITY_CATEGORIES, type ArchedQualityCategory, type ArchedQualityTile } from "@/constants/public-cards-stage3";

export function ArchedMagazineGrid({ tiles }: { tiles: readonly ArchedQualityTile[] }) {
  const reduced = Boolean(useReducedMotion());
  const [category, setCategory] = useState<ArchedQualityCategory>("Semua");
  const [selected, setSelected] = useState<ArchedQualityTile | null>(null);

  const visible = category === "Semua" ? tiles : tiles.filter((t) => t.category === category);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori mutu TBS">
        {ARCHED_QUALITY_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] sm:text-sm ${isActive ? "bg-[#132A1E] text-white" : "bg-black/[0.06] text-[#132A1E] hover:bg-black/10"}`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <motion.div layout={!reduced} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((tile) => (
          <motion.button
            key={tile.id}
            type="button"
            layout={!reduced}
            onClick={() => setSelected(tile)}
            whileHover={reduced ? undefined : { y: -4 }}
            style={{ backgroundColor: tile.bgHex, color: tile.textHex }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl p-5 text-left shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
          >
            <div className="relative h-48 w-full overflow-hidden rounded-t-[7rem] rounded-b-2xl">
              <Image src={tile.imageSrc} alt={tile.imageAlt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: tile.objectPosition }} />
            </div>
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: tile.mutedHex }}>{tile.category}</p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em]">{tile.title}</h3>
              <p className="mt-1.5 text-sm leading-[1.6]" style={{ color: tile.mutedHex }}>{tile.shortSpec}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#0d1f16]/70 backdrop-blur-xs"
          >
            <motion.div
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#F7F6F2] p-6 text-[#132A1E] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{selected.category}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em]">{selected.title}</h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Tutup rincian parameter mutu" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#132A1E] hover:bg-[#132A1E] hover:text-white">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative mt-5 h-48 w-full overflow-hidden rounded-t-[6rem] rounded-b-2xl">
                <Image src={selected.imageSrc} alt={selected.imageAlt} fill sizes="400px" className="object-cover" style={{ objectPosition: selected.objectPosition }} />
              </div>
              <div className="mt-6 space-y-5 text-sm leading-[1.65] text-[#4A6157]">
                <div><p className="text-xs font-semibold uppercase tracking-wider text-[#132A1E]">Standar Teknis</p><p className="mt-1">{selected.technicalStandard}</p></div>
                <div className="border-t border-black/10 pt-4"><p className="text-xs font-semibold uppercase tracking-wider text-[#132A1E]">Dampak terhadap Mutu</p><p className="mt-1">{selected.qualityImpact}</p></div>
                <div className="border-t border-black/10 pt-4"><p className="text-xs font-semibold uppercase tracking-wider text-[#132A1E]">Catatan Operasional</p><p className="mt-1">{selected.operationalNote}</p></div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
