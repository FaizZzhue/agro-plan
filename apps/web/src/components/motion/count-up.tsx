"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { formatLocaleNumber } from "@/lib/format-number";

type CountUpProps = { from?: number; to: number; decimals?: number; duration?: number; prefix?: string; suffix?: string; className?: string };

export function CountUp({ from = 0, to, decimals = 0, duration = 1.2, prefix = "", suffix = "", className = "" }: CountUpProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [current, setCurrent] = React.useState(from);

  React.useEffect(() => {
    if (!inView) return;
    if (reduced) { setCurrent(to); return; }
    let rafId = 0;
    const start = performance.now();
    const totalMs = Math.max(200, duration * 1000);
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / totalMs);
      setCurrent(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [from, to, duration, inView, reduced]);

  return <span ref={ref} className={`tabular-nums ${className}`}>{prefix}{formatLocaleNumber(current, decimals)}{suffix}</span>;
}
