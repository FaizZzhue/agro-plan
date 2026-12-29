"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ScenicZoneItem } from "@/constants/public-cards-data";

export function ExpandingScenicStrip({ zones }: { zones: readonly ScenicZoneItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(zones[1]?.id ?? zones[0]!.id);
  const active = zones.find((z) => z.id === activeId) ?? zones[0]!;

  return (
    <section className="relative overflow-x-clip bg-[#0d1f16] text-white">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: 0.45 }} className="absolute inset-0">
            <Image src={active.imageSrc} alt={active.imageAlt} fill sizes="100vw" className="object-cover" style={{ objectPosition: active.objectPosition }} />
          </motion.div>
        </AnimatePresence>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d1f16]/92 via-[#0d1f16]/72 to-[#0d1f16]/45" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">{active.regionTag}</p>
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">{active.title}</h2>
                <p className="mt-4 max-w-md text-sm leading-[1.65] text-[#dcebe5] sm:text-base">{active.summary}</p>
                <p className="mt-5 inline-block border-t border-white/20 pt-3 font-mono text-sm font-semibold text-[#C6EE74]">{active.metric}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7">
            <div className="flex gap-3 overflow-x-auto pb-2 lg:h-[360px] lg:overflow-visible lg:pb-0">
              {zones.map((zone) => {
                const isActive = zone.id === active.id;
                return (
                  <motion.button
                    key={zone.id}
                    type="button"
                    layout={!reduced}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(zone.id)}
                    onClick={() => setActiveId(zone.id)}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    className={`group relative h-[250px] shrink-0 overflow-hidden rounded-3xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6EE74] lg:h-full ${isActive ? "w-[240px] ring-2 ring-[#C6EE74] lg:flex-[2.4]" : "w-[155px] opacity-80 hover:opacity-100 lg:flex-1"}`}
                  >
                    <Image src={zone.imageSrc} alt={zone.imageAlt} fill sizes="(max-width: 1024px) 240px, 320px" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: zone.objectPosition }} />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#0d1f16]/25 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="font-mono text-[11px] font-medium text-[#C6EE74]">{zone.metric}</p>
                      <p className="mt-1 font-display text-base font-semibold leading-tight text-white">{zone.title}</p>
                    </div>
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
