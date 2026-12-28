"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { SUSTAINABILITY_PRACTICES } from "@/lib/company-profile";

export function SustainabilityTabs() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = React.useState<string>(
    SUSTAINABILITY_PRACTICES[0].id
  );
  const current =
    SUSTAINABILITY_PRACTICES.find((p) => p.id === activeId) ??
    SUSTAINABILITY_PRACTICES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div
        role="tablist"
        aria-label="Praktik agronomi dan keberlanjutan"
        className="flex flex-col gap-2 lg:col-span-4"
      >
        {SUSTAINABILITY_PRACTICES.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className="relative rounded-2xl px-5 py-4 text-left transition-colors"
            >
              {isActive ? (
                <motion.span
                  layoutId="sustainability-tab-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-[#132a1e]"
                />
              ) : null}
              <span
                className={
                  isActive
                    ? "relative z-10 block text-sm font-semibold text-white"
                    : "relative z-10 block text-sm font-medium text-[#4a6157] hover:text-[#132a1e]"
                }
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-[#f7f6f2] p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132a1e]">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#425a4e] sm:text-base">
              {current.summary}
            </p>
            <ul className="mt-5 space-y-3 border-t border-border pt-5">
              {current.practices.map((practice) => (
                <li
                  key={practice}
                  className="flex items-start gap-3 text-sm leading-[1.65] text-[#132a1e]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]"
                    aria-hidden="true"
                  />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
