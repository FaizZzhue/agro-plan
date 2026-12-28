"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type CarouselStageItem = {
  id: string;
  status: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
};

type WorkflowCardSwapProps = {
  items: readonly CarouselStageItem[];
};

export function WorkflowCardSwap({ items }: WorkflowCardSwapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = items[activeIndex] ?? items[0];

  if (!current) return null;

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="space-y-2 lg:col-span-5">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={
                isActive
                  ? "flex w-full items-center justify-between border-l-2 border-[#132a1e] bg-[#f7f6f2] px-5 py-3.5 text-left transition-colors"
                  : "flex w-full items-center justify-between border-l-2 border-border px-5 py-3 text-left text-[#5c7268] transition-colors hover:border-[#132a1e]/40 hover:text-[#132a1e]"
              }
            >
              <div>
                <p className="text-[11px] font-medium text-[#1e4d36]">
                  {item.status}
                </p>
                <p
                  className={
                    isActive
                      ? "mt-0.5 text-sm font-semibold text-[#132a1e]"
                      : "mt-0.5 text-sm font-medium"
                  }
                >
                  {item.title}
                </p>
              </div>
            </button>
          );
        })}

        <div className="flex items-center gap-2 pt-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Tahap sebelumnya"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132a1e] transition-colors hover:bg-[#132a1e] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Tahap berikutnya"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#132a1e] transition-colors hover:bg-[#132a1e] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -20, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-[#132a1e] p-7 text-white sm:p-9"
          >
            <p className="text-xs font-semibold text-[#c5e87d]">
              {current.status}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-white">
              {current.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-[1.65] text-[#d4e7df] sm:text-base">
              {current.summary}
            </p>

            <div className="mt-6 flex items-baseline justify-between border-t border-white/15 pt-4">
              <span className="text-xs text-[#a8c8bb]">
                {current.metricLabel}
              </span>
              <span className="text-sm font-semibold text-[#c5e87d]">
                {current.metricValue}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
