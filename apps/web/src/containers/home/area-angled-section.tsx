"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Sprout } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { AREA_DASHED_PATH, AREA_LIME_PATH, AREA_METRICS, AREA_PHOTO_CLIP_PATH } from "@/constants/area-geometry";

export function AreaAngledSection() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="area-photo-clip" clipPathUnits="objectBoundingBox">
            <path d={AREA_PHOTO_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative w-full lg:aspect-[1400/760]">
        <svg viewBox="0 0 1400 760" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
          <path d={AREA_LIME_PATH} fill="#C6EE74" />
          <path d={AREA_DASHED_PATH} fill="#FFFFFF" stroke="#132A1E" strokeOpacity="0.38" strokeWidth="1.8" strokeDasharray="7 7" />
        </svg>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, x: -20, y: 10 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col justify-between rounded-[2rem] bg-[#C6EE74] p-7 text-[#132A1E] sm:p-9 lg:absolute lg:top-0 lg:left-0 lg:h-[60%] lg:w-[46%] lg:rounded-none lg:bg-transparent lg:p-10 xl:p-12"
        >
          <div>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Pasokan <span className="inline-block rounded-xl bg-white px-2.5 py-0.5 text-[#132A1E]">TBS terukur</span> untuk kepastian olah pabrik mitra.
            </h2>
            <p className="mt-4 max-w-[420px] text-sm leading-[1.6] text-[#1f4030] xl:text-base">
              Setiap blok afdeling dikelola dengan jadwal panen konsisten, pemeriksaan kewajaran catatan, serta penyelarasan kapasitas armada sebelum pengiriman ke PKS.
            </p>
          </div>
          <div className="mt-6 lg:mt-4">
            <Link href="/operasional" className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#132A1E] shadow-xs transition-colors hover:bg-[#132A1E] hover:text-white">
              Pelajari Standar Operasional
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: 0.08 }}
          className="relative z-10 mt-4 rounded-3xl border-2 border-dashed border-[#132A1E]/35 bg-white p-6 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:flex lg:h-[33%] lg:w-[39%] lg:items-center lg:rounded-none lg:border-0 lg:bg-transparent lg:px-10 lg:py-6"
        >
          <div className="grid w-full grid-cols-3 gap-4">
            {AREA_METRICS.map((m, idx) => (
              <div key={m.label} className={idx > 0 ? "border-l border-dashed border-[#132A1E]/25 pl-4" : ""}>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#132A1E] xl:text-3xl"><CountUp to={m.to} /></p>
                <p className="mt-1 text-xs font-medium text-[#4a6157]">{m.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-[2rem] lg:absolute lg:top-0 lg:bottom-0 lg:left-[40.47%] lg:mt-0 lg:aspect-auto lg:w-[59.53%] lg:rounded-none lg:[clip-path:url(#area-photo-clip)]"
        >
          <Image src="/images/about-estate.webp" alt="Hamparan blok perkebunan kelapa sawit PT Bumi Sawit Mandiri yang tertata rapi" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-center" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0d1f16]/60 via-[#0d1f16]/15 to-transparent" />

          <motion.div animate={reduced ? undefined : { y: [0, -6, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }} whileHover={{ scale: 1.05 }} className="absolute top-[42%] left-[28%] flex h-24 w-28 rotate-[10deg] flex-col items-center justify-center rounded-[1.5rem] bg-[#C6EE74] p-3 text-center text-[#132A1E] shadow-lg sm:h-28 sm:w-32">
            <Sprout className="h-5 w-5" aria-hidden="true" />
            <span className="mt-1.5 text-xs font-semibold leading-tight sm:text-sm">Panen Terjadwal</span>
          </motion.div>

          <motion.div animate={reduced ? undefined : { y: [0, 6, 0] }} transition={{ duration: 5.3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} whileHover={{ scale: 1.06 }} className="absolute top-[52%] right-[10%] flex h-20 w-20 items-center justify-center rounded-full bg-white/95 p-2.5 text-center text-[#132A1E] shadow-lg sm:h-24 sm:w-24">
            <span className="text-[11px] font-semibold leading-tight sm:text-xs">Banyuasin<span className="mt-0.5 block text-[10px] font-normal text-[#4a6157]">Sumsel</span></span>
          </motion.div>

          <motion.div animate={reduced ? undefined : { y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} whileHover={{ scale: 1.05 }} className="absolute bottom-[8%] left-[12%] flex h-24 w-24 items-center justify-center rounded-full bg-[#132A1E]/95 p-3 text-center text-white shadow-lg sm:h-28 sm:w-28">
            <span className="text-xs font-semibold leading-tight">Tersebar<span className="mt-0.5 block font-mono text-[#C6EE74]">20 Blok</span></span>
          </motion.div>

          <motion.div animate={reduced ? undefined : { y: [0, 5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }} whileHover={{ scale: 1.05 }} className="absolute bottom-[17%] left-[37%] -rotate-[14deg] rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-[#132A1E] shadow-lg sm:px-5 sm:py-2.5 sm:text-sm">
            Mutu Terukur
          </motion.div>

          <motion.div animate={reduced ? undefined : { y: [0, -4, 0] }} transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} whileHover={{ scale: 1.06 }} className="absolute right-[7%] bottom-[7%] flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <svg viewBox="0 0 120 110" className="h-full w-full drop-shadow-lg" aria-hidden="true">
              <path d="M 52 10 Q 60 -2 68 10 L 112 86 Q 120 100 104 102 L 16 102 Q 0 100 8 86 Z" fill="#C6EE74" />
            </svg>
            <span className="absolute pt-4 text-xs font-semibold text-[#132A1E]">AgroPlan</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
