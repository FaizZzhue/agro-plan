"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { FolderSheetItem } from "@/constants/public-cards-data";

export function LayeredFolderDeck({ sheets }: { sheets: readonly FolderSheetItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(sheets[0]!.id);
  const activeIdx = Math.max(0, sheets.findIndex((s) => s.id === activeId));

  // Reorder so inactive sheets sit neatly behind the active front sheet
  const ordered = [...sheets.slice(0, activeIdx), ...sheets.slice(activeIdx + 1), sheets[activeIdx]!];

  return (
    <section className="overflow-x-clip py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
            Akses cepat kemitraan, dokumen &amp; warta
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
            Pilih tab berkas di bawah untuk menarik lembar informasi ke lapisan terdepan.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {sheets.map((sheet) => {
            const isActive = sheet.id === activeId;
            return (
              <button
                key={sheet.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(sheet.id)}
                style={isActive ? { backgroundColor: sheet.bgHex, color: sheet.textHex } : undefined}
                className={`rounded-t-2xl px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] sm:text-sm ${isActive ? "shadow-sm" : "bg-black/[0.06] text-[#132A1E] hover:bg-black/10"}`}
              >
                {sheet.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="relative mt-2 min-h-[340px] sm:min-h-[300px]">
          {ordered.map((sheet, stackPos) => {
            const isFront = stackPos === ordered.length - 1;
            const depth = ordered.length - 1 - stackPos;
            return (
              <motion.div
                key={sheet.id}
                layout={!reduced}
                onClick={() => !isFront && setActiveId(sheet.id)}
                animate={reduced ? undefined : { y: depth * 16, scale: 1 - depth * 0.025, opacity: isFront ? 1 : 0.88 - depth * 0.1 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                style={{ backgroundColor: sheet.bgHex, color: sheet.textHex, zIndex: 10 + stackPos }}
                className={`rounded-3xl p-7 shadow-lg sm:p-10 ${isFront ? "relative" : "pointer-events-auto absolute inset-x-0 top-0 cursor-pointer"}`}
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: sheet.mutedHex }}>{sheet.tabLabel}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{sheet.title}</h3>
                    <p className="mt-3 text-sm leading-[1.65] sm:text-base" style={{ color: sheet.mutedHex }}>{sheet.description}</p>
                    <div className="mt-6">
                      <Link href={sheet.ctaHref} className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${sheet.btnClass}`}>
                        {sheet.ctaLabel}
                      </Link>
                    </div>
                  </div>
                  <ul className="space-y-3 border-t border-current/15 pt-5 text-sm lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                    {sheet.highlights.map((pt) => (
                      <li key={pt} className="leading-[1.6]" style={{ color: sheet.mutedHex }}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
