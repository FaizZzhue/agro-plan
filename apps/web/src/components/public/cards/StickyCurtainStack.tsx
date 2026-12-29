"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { CurtainTrackPanel } from "@/constants/public-cards-original";

function CurtainPanel({ panel, index, total, reduced }: { panel: CurtainTrackPanel; index: number; total: number; reduced: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced || index === total - 1 ? [1, 1] : [1, 0.94]);

  return (
    <div ref={ref} className="sticky top-20 mb-6 last:mb-0" style={{ zIndex: 10 + index }}>
      <motion.div
        style={{ scale, backgroundColor: panel.bgHex, color: panel.textHex }}
        className="rounded-[2rem] p-7 shadow-lg ring-1 ring-black/10 sm:p-10"
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-block h-2 w-9 rounded-full" style={{ backgroundColor: panel.accentHex }} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider" style={{ color: panel.mutedHex }}>{panel.tag}</p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{panel.title}</h3>
            <p className="mt-3 text-sm leading-[1.65] sm:text-base" style={{ color: panel.mutedHex }}>{panel.summary}</p>
          </div>
          <ul className="space-y-3 border-t border-current/15 pt-5 text-sm lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {panel.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 leading-[1.6]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: panel.accentHex }} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function StickyCurtainStack({ panels }: { panels: readonly CurtainTrackPanel[] }) {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="overflow-x-clip">
      {panels.map((panel, idx) => (
        <CurtainPanel key={panel.id} panel={panel} index={idx} total={panels.length} reduced={reduced} />
      ))}
    </div>
  );
}
