"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { INSPECTION_LENS_COMPARISON } from "@/constants/public-cards-original";

export function InspectionLensCard() {
  const reduced = Boolean(useReducedMotion());
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(52);
  const dragging = useRef(false);

  const rawPct = useMotionValue(52);
  const smoothPct = useSpring(rawPct, { stiffness: 320, damping: 34 });
  const clipPath = useMotionTemplate`inset(0 ${smoothPct}% 0 0)`;
  const handleLeft = useMotionTemplate`calc(100% - ${smoothPct}%)`;

  function updateFromPct(nextPct: number) {
    const clamped = Math.max(8, Math.min(92, Math.round(nextPct)));
    setPct(clamped);
    rawPct.set(100 - clamped);
  }

  function updateFromClientX(clientX: number) {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    updateFromPct(((clientX - rect.left) / rect.width) * 100);
  }

  return (
    <div className="space-y-5">
      <div
        ref={boxRef}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); updateFromClientX(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) updateFromClientX(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        className="relative h-[320px] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl bg-[#132A1E] shadow-md sm:h-[380px]"
      >
        {/* Right/Under Layer: Operasional Terencana */}
        <div className="absolute inset-0">
          <Image src={INSPECTION_LENS_COMPARISON.afterImage} alt="Operasional perkebunan terencana bersama AgroPlan" fill sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#0d1f16]/45 to-[#0d1f16]/25" />
          <div className="absolute right-6 bottom-6 max-w-sm text-right text-white">
            <span className="inline-block rounded-full bg-[#C6EE74] px-3 py-1 text-xs font-semibold text-[#132A1E]">{INSPECTION_LENS_COMPARISON.afterLabel}</span>
            <ul className="mt-3 space-y-1 text-xs leading-relaxed text-[#dcebe5]">
              {INSPECTION_LENS_COMPARISON.afterPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>

        {/* Left/Clipped Layer: Pencatatan Konvensional */}
        <motion.div style={{ clipPath: reduced ? `inset(0 ${100 - pct}% 0 0)` : clipPath }} className="absolute inset-0">
          <Image src={INSPECTION_LENS_COMPARISON.beforeImage} alt="Pencatatan perkebunan konvensional" fill sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover grayscale" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1C2320]/92 via-[#1C2320]/55 to-[#1C2320]/30" />
          <div className="absolute bottom-6 left-6 max-w-sm text-left text-white">
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1C2320]">{INSPECTION_LENS_COMPARISON.beforeLabel}</span>
            <ul className="mt-3 space-y-1 text-xs leading-relaxed text-white/85">
              {INSPECTION_LENS_COMPARISON.beforePoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </motion.div>

        {/* Divider Handle */}
        <motion.div style={{ left: reduced ? `${pct}%` : handleLeft }} aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#C6EE74]">
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#132A1E] bg-[#C6EE74] font-mono text-xs font-bold text-[#132A1E] shadow-lg">
            ||
          </div>
        </motion.div>
      </div>

      {/* Accessible Keyboard Slider Control */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3.5 text-xs text-[#4A6157]">
        <span className="font-semibold text-[#132A1E]">{INSPECTION_LENS_COMPARISON.beforeLabel}</span>
        <input
          type="range"
          min={8}
          max={92}
          value={pct}
          onChange={(e) => updateFromPct(Number(e.target.value))}
          aria-label="Geser perbandingan Pencatatan Konvensional dan Operasional Terencana"
          className="h-2 w-full max-w-xs accent-[#1E4D36]"
        />
        <span className="font-semibold text-[#1E4D36]">{INSPECTION_LENS_COMPARISON.afterLabel}</span>
      </div>
    </div>
  );
}
