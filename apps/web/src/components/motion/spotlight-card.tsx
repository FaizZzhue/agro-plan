"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

type SpotlightCardProps = { children: React.ReactNode; className?: string; spotlightColor?: string; spotlightSize?: number };

export function SpotlightCard({ children, className = "", spotlightColor = "rgba(156, 224, 200, 0.14)", spotlightSize = 320 }: SpotlightCardProps) {
  const reduced = useReducedMotion();
  const [pos, setPos] = React.useState({ x: 0, y: 0, active: false });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  }

  return (
    <div onMouseMove={onMove} onMouseLeave={() => setPos((p) => ({ ...p, active: false }))} className={`relative overflow-hidden ${className}`}>
      {!reduced ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ opacity: pos.active ? 1 : 0, background: `radial-gradient(${spotlightSize}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)` }}
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
