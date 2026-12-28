"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

type ClipRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function ClipReveal({
  children,
  className = "",
  delay = 0,
}: ClipRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.97,
        clipPath: "inset(0% 0% 10% 0% round 24px)",
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0% round 24px)",
      }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
