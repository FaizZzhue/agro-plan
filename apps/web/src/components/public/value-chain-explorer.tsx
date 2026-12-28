"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { VALUE_CHAIN_STAGES } from "@/lib/company-profile";

export function ValueChainExplorer() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = VALUE_CHAIN_STAGES[activeIdx] ?? VALUE_CHAIN_STAGES[0];

  if (!current) return null;

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Rantai nilai kebun hingga PKS mitra"
        className="grid gap-2 border-b border-border sm:grid-cols-2 lg:grid-cols-5"
      >
        {VALUE_CHAIN_STAGES.map((stage, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
              className="relative px-3 py-3.5 text-left transition-colors"
            >
              <span
                className={
                  isActive
                    ? "block text-sm font-semibold text-[#132a1e]"
                    : "block text-sm font-medium text-[#5c7268] hover:text-[#132a1e]"
                }
              >
                {stage.title}
              </span>
              {isActive ? (
                <motion.span
                  layoutId="value-chain-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-[#132a1e]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 rounded-3xl bg-[#f7f6f2] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132a1e]">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#425a4e] sm:text-base">
              {current.summary}
            </p>
          </div>

          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <p className="text-xs font-medium text-[#5c7268]">
                Parameter Dipantau
              </p>
              <p className="mt-1.5 text-xs leading-[1.6] font-semibold text-[#132a1e]">
                {current.monitoredParams}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5c7268]">
                Divisi Penanggung Jawab
              </p>
              <p className="mt-1.5 text-xs leading-[1.6] font-semibold text-[#132a1e]">
                {current.division}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#5c7268]">
                Keluaran Operasional
              </p>
              <p className="mt-1.5 text-xs leading-[1.6] font-semibold text-[#132a1e]">
                {current.output}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
