"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

type FadeContentProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: boolean;
};

export function FadeContent({
  children,
  className = "",
  delay = 0,
  duration = 0.55,
  distance = 18,
  blur = false,
}: FadeContentProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: distance,
        filter: blur ? "blur(4px)" : "blur(0px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
