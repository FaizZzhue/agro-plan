"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";

type CountUpProps = {
  from?: number;
  to: number;
  decimals?: number;
  decimal?: string;
  separator?: string;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

function formatNumber(
  value: number,
  decimals: number,
  decimal: string,
  separator: string
): string {
  const fixed = value.toFixed(decimals);
  const parts = fixed.split(".");
  const intPart = parts[0] ?? "0";
  const fracPart = parts[1];
  const grouped = separator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : intPart;
  return fracPart !== undefined ? `${grouped}${decimal}${fracPart}` : grouped;
}

export function CountUp({
  from = 0,
  to,
  decimals = 0,
  decimal = ",",
  separator = ".",
  duration = 1.2,
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = React.useState(from);

  React.useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setCurrent(to);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const totalMs = Math.max(200, duration * 1000);

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / totalMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(from + (to - from) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [from, to, duration, inView, prefersReducedMotion]);

  const displayed = formatNumber(current, decimals, decimal, separator);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {displayed}
      {suffix}
    </span>
  );
}
