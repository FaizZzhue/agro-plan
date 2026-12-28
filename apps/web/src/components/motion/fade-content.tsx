"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

type FadeContentProps = { children: React.ReactNode; className?: string; delay?: number; distance?: number };

export function FadeContent({ children, className = "", delay = 0, distance = 18 }: FadeContentProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
