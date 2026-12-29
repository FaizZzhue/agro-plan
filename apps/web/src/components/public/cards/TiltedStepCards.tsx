"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { TiltedQualityItem } from "@/constants/public-cards-data";

export function TiltedStepCards({ items }: { items: readonly TiltedQualityItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState(items[0]!.id);
  const selected = items.find((i) => i.id === selectedId) ?? items[0]!;

  return (
    <section className="overflow-x-clip py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Empat tahap kontrol mutu Tandan Buah Segar
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Klik kartu untuk menelaah standar kematangan, waktu angkut, sortasi BJR, serta audit kewajaran catatan data.
            </p>
          </div>
          <Link href="/operasional/mutu-tbs" className="text-sm font-semibold text-[#132A1E] underline-offset-4 hover:text-[#1E4D36] hover:underline">
            Matriks Standar Mutu
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const isSelected = item.id === selected.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                initial={false}
                animate={reduced ? undefined : { rotate: isSelected ? 0 : item.rotateDeg, y: isSelected ? -8 : 0 }}
                whileHover={reduced ? undefined : { rotate: 0, y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{ backgroundColor: item.bgHex, color: item.textHex }}
                className={`flex min-h-[220px] flex-col justify-between rounded-3xl p-6 text-left shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] ${isSelected ? "shadow-lg ring-2 ring-[#132A1E]" : "ring-1 ring-black/5"}`}
              >
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: item.mutedHex }}>{item.stage}</span>
                <div className="mt-5">
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: item.mutedHex }}>{item.target}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid gap-6 rounded-3xl bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{selected.stage}</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#132A1E]">{selected.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4A6157]">{selected.detail}</p>
            </div>
            <div className="border-t border-border pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <p className="text-xs font-semibold text-[#132A1E]">Dampak Operasional</p>
              <p className="mt-1.5 text-sm leading-[1.65] text-[#4A6157]">{selected.impact}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
