"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type ParallaxPhotoFrameProps = {
  src: string;
  alt: string;
  maskClass: string;
};

export function ParallaxPhotoFrame({
  src,
  alt,
  maskClass,
}: ParallaxPhotoFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={ref}
      className={`relative aspect-[16/10] overflow-hidden bg-[#e6f2ea] ${maskClass}`}
    >
      {prefersReducedMotion ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
        />
      ) : (
        <motion.div
          style={{ y }}
          className="relative -top-[7%] h-[114%] w-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
        </motion.div>
      )}
    </div>
  );
}
