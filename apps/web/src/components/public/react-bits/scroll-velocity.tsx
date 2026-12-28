"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

type ScrollVelocityProps = {
  text: string;
  velocity?: number;
  className?: string;
};

export function ScrollVelocity({
  text,
  velocity = 26,
  className = "",
}: ScrollVelocityProps) {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.5], {
    clamp: false,
  });

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const moveBy =
      (velocity * (delta / 1000) * (1 + Math.abs(velocityFactor.get()))) / 10;
    const next = baseX.get() - moveBy;
    baseX.set(next <= -50 ? 0 : next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (prefersReducedMotion) {
    return (
      <div
        className={`overflow-hidden border-y border-border bg-white py-3.5 text-center ${className}`}
      >
        <p className="text-xs font-semibold tracking-[0.26em] text-[#11382a]/70">
          {text}
        </p>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y border-border bg-white py-3.5 select-none ${className}`}
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2, 3].map((copy) => (
          <span
            key={copy}
            className="pr-10 text-xs font-semibold tracking-[0.28em] text-[#11382a]/65"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
