"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GOVERNANCE_DIVISIONS } from "@/lib/company-profile";

export function DivisionGalleryAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = React.useState(0);

  return (
    <div className="flex flex-col gap-3 lg:h-[330px] lg:flex-row">
      {GOVERNANCE_DIVISIONS.map((item, idx) => {
        const isActive = idx === activeIdx;
        return (
          <motion.button
            key={item.division}
            type="button"
            onClick={() => setActiveIdx(idx)}
            onMouseEnter={() => setActiveIdx(idx)}
            layout={!prefersReducedMotion}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-expanded={isActive}
            className={
              isActive
                ? "flex flex-col justify-between rounded-3xl bg-[#132a1e] p-6 text-left text-white lg:flex-[2.4]"
                : "flex flex-col justify-between rounded-3xl border border-border bg-[#f7f6f2] p-5 text-left text-[#132a1e] transition-colors hover:bg-[#e9f2ec] lg:flex-1"
            }
          >
            <span
              className={
                isActive
                  ? "text-xs font-medium text-[#c5e87d]"
                  : "text-xs font-medium text-[#4a6157]"
              }
            >
              {item.scope}
            </span>

            <div className="mt-4">
              <h3
                className={
                  isActive
                    ? "font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl"
                    : "font-display text-base font-semibold tracking-[-0.02em] text-[#132a1e]"
                }
              >
                {item.division}
              </h3>

              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.p
                    key="desc"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.25 }}
                    className="mt-3 text-sm leading-[1.65] text-[#d4e7df]"
                  >
                    {item.description}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
