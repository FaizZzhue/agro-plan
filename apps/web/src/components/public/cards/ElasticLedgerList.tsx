"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ElasticLedgerItem } from "@/constants/public-cards-original";

export function ElasticLedgerList({ items }: { items: readonly ElasticLedgerItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [openId, setOpenId] = useState<string>(items[0]!.id);
  const [hoveredItem, setHoveredItem] = useState<ElasticLedgerItem | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 26 });
  const y = useSpring(rawY, { stiffness: 260, damping: 26 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left + 20);
    rawY.set(e.clientY - rect.top - 70);
  }

  return (
    <div onMouseMove={handleMove} onMouseLeave={() => setHoveredItem(null)} className="relative overflow-x-clip">
      {/* Floating Cursor Thumbnail Preview (Desktop only) */}
      {!reduced && hoveredItem ? (
        <motion.div
          style={{ x, y }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-20 hidden h-32 w-48 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl lg:block"
        >
          <Image src={hoveredItem.imageSrc} alt={hoveredItem.imageAlt} fill sizes="192px" className="object-cover" />
        </motion.div>
      ) : null}

      <div className="divide-y divide-black/15 border-y border-black/15">
        {items.map((item) => {
          const isOpen = item.id === openId;
          return (
            <div key={item.id} onMouseEnter={() => setHoveredItem(item)}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="flex w-full flex-col justify-between gap-2 py-5 text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] sm:flex-row sm:items-baseline"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                  <span className="w-36 shrink-0 text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{item.category}</span>
                  <span className="font-display text-xl font-semibold tracking-[-0.02em] text-[#132A1E] sm:text-2xl">{item.title}</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#4A6157]">{item.metric}</span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-4 pb-6 sm:pl-41 lg:grid-cols-12 lg:items-center">
                      <p className="text-sm leading-[1.65] text-[#4A6157] lg:col-span-9">{item.detail}</p>
                      <div className="relative h-24 w-full overflow-hidden rounded-2xl lg:col-span-3 lg:hidden">
                        <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="300px" className="object-cover" />
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
