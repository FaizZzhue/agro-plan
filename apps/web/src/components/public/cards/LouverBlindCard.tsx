"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { LouverSlatItem } from "@/constants/public-cards-original";

export function LouverBlindCard({ slats }: { slats: readonly LouverSlatItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [openId, setOpenId] = useState<string>(slats[0]!.id);

  return (
    <div className="space-y-2.5" style={{ perspective: "1200px" }}>
      {slats.map((slat, idx) => {
        const isOpen = slat.id === openId;
        const isVision = slat.tone === "vision";
        return (
          <motion.button
            key={slat.id}
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpenId(slat.id)}
            initial={reduced ? false : { rotateX: -68, opacity: 0 }}
            whileInView={{ rotateX: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className={`block w-full rounded-2xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] sm:p-6 ${
              isVision
                ? "border-[#132A1E] bg-[#132A1E] text-white"
                : isOpen
                  ? "border-[#132A1E]/25 bg-white text-[#132A1E] shadow-md"
                  : "border-black/10 bg-[#FAF9F6] text-[#132A1E] hover:bg-white"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className={`text-xs font-semibold uppercase tracking-wider ${isVision ? "text-[#C6EE74]" : "text-[#1E4D36]"}`}>
                {slat.label}
              </span>
              <span className={`text-xs ${isVision ? "text-[#a8c8bb]" : "text-[#4A6157]"}`}>
                {isOpen ? "Terbuka" : "Buka bilah"}
              </span>
            </div>
            <p className={`mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] sm:text-xl ${isVision ? "text-white" : "text-[#132A1E]"}`}>
              {slat.headline}
            </p>
            {isOpen ? (
              <p className={`mt-2.5 border-t pt-2.5 text-sm leading-[1.65] ${isVision ? "border-white/15 text-[#dcebe5]" : "border-black/10 text-[#4A6157]"}`}>
                {slat.detail}
              </p>
            ) : null}
          </motion.button>
        );
      })}
    </div>
  );
}
