"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import type { MilestoneItem } from "@/types/public";

type DigitalTimelineProps = { milestones: readonly MilestoneItem[] };

export function DigitalTimeline({ milestones }: DigitalTimelineProps) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <div ref={ref} className="relative pl-8 sm:pl-10">
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-border" />
      {!reduced ? <motion.div aria-hidden="true" style={{ scaleY: scrollYProgress, transformOrigin: "top" }} className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-[#132a1e]" /> : null}
      <div className="space-y-8">
        {milestones.map((item) => (
          <div key={item.stage} className="relative">
            <span aria-hidden="true" className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border-2 border-[#132a1e] bg-[#c5e87d] sm:-left-[38px]" />
            <p className="text-xs font-semibold text-[#1e4d36]">{item.stage}</p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#132a1e]">{item.title}</h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-[1.65] text-[#4a6157]">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
