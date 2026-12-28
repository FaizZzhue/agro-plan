"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

type BlurTextProps = { text: string; className?: string; delay?: number; as?: "h1" | "h2" | "p" | "span" };

export function BlurText({ text, className = "", delay = 45, as = "h1" }: BlurTextProps) {
  const reduced = useReducedMotion();
  const words = React.useMemo(() => text.split(" "), [text]);
  const Tag = as;

  if (reduced) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(6px)", y: 14 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: (idx * delay) / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block will-change-transform"
        >
          {word}{idx < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
