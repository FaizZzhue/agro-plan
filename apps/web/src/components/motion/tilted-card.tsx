"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type TiltedCardProps = { children: React.ReactNode; className?: string; maxTilt?: number; scaleOnHover?: number };

export function TiltedCard({ children, className = "", maxTilt = 3.5, scaleOnHover = 1.012 }: TiltedCardProps) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const scale = useSpring(useMotionValue(1), { stiffness: 180, damping: 24 });

  if (reduced) return <div className={className}>{children}</div>;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * maxTilt * 2);
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * maxTilt * 2);
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => scale.set(scaleOnHover)}
        onMouseLeave={() => { rotateX.set(0); rotateY.set(0); scale.set(1); }}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
