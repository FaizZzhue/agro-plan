"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type ParallaxImageProps = { src: string; alt: string; priority?: boolean; sizes?: string };

export function ParallaxImage({ src, alt, priority = true, sizes = "100vw" }: ParallaxImageProps) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {reduced ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <motion.div style={{ scale, y }} className="relative h-full w-full will-change-transform">
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        </motion.div>
      )}
    </div>
  );
}
