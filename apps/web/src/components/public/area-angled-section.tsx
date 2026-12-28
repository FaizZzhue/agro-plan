"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sprout } from "lucide-react";
import { CountUp } from "@/components/public/react-bits/count-up";

export function AreaAngledSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-5">
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -24, y: 12 }
            }
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] bg-[#c5e87d] p-7 text-[#132a1e] sm:p-9 lg:[clip-path:polygon(0_0,100%_0,93%_100%,0_100%)]"
          >
            <div className="lg:pr-6">
              <h2 className="text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-[#132a1e]">
                Pasokan{" "}
                <span className="inline-block rounded-xl bg-white px-2.5 py-0.5 text-[#132a1e]">
                  TBS terukur
                </span>{" "}
                untuk kepastian olah pabrik mitra.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1f4030] sm:text-base">
                Setiap blok afdeling dikelola dengan jadwal panen konsisten,
                pemeriksaan kewajaran catatan, serta penyelarasan kapasitas
                armada sebelum pengiriman ke PKS.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/operasional"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#132a1e] shadow-xs transition-colors hover:bg-[#132a1e] hover:text-white"
              >
                <span>Pelajari Standar Operasional</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border-2 border-dashed border-[#132a1e]/25 bg-white p-6"
          >
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#132a1e] sm:text-3xl">
                  <CountUp to={20} />
                </p>
                <p className="mt-1 text-xs font-medium text-[#4a6157]">
                  Blok Terkelola
                </p>
              </div>
              <div className="border-l border-dashed border-[#132a1e]/20 pl-4">
                <p className="font-mono text-2xl font-semibold text-[#132a1e] sm:text-3xl">
                  <CountUp to={36} />
                </p>
                <p className="mt-1 text-xs font-medium text-[#4a6157]">
                  Bulan Histori
                </p>
              </div>
              <div className="border-l border-dashed border-[#132a1e]/20 pl-4">
                <p className="font-mono text-2xl font-semibold text-[#132a1e] sm:text-3xl">
                  <CountUp to={4} />
                </p>
                <p className="mt-1 text-xs font-medium text-[#4a6157]">
                  Divisi Audit
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, x: 24, y: 12 }
          }
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[360px] overflow-hidden rounded-[2rem] lg:col-span-7 lg:min-h-[480px]"
        >
          <Image
            src="/images/about-estate.webp"
            alt="Hamparan blok perkebunan kelapa sawit PT Bumi Sawit Mandiri yang tertata rapi"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#0d1f16]/55 via-transparent to-[#0d1f16]/15"
          />

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="absolute top-6 left-6 flex h-24 w-28 -rotate-3 flex-col items-center justify-center rounded-2xl bg-[#c5e87d] p-3 text-center text-[#132a1e] shadow-md sm:top-10 sm:left-10"
          >
            <Sprout className="h-5 w-5" aria-hidden="true" />
            <span className="mt-1.5 text-xs font-semibold leading-tight">
              Panen Terjadwal
            </span>
          </motion.div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 7, 0] }}
            transition={{
              duration: 5.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            whileHover={{ scale: 1.06 }}
            className="absolute top-12 right-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/95 p-3 text-center text-[#132a1e] shadow-md backdrop-blur-sm sm:top-16 sm:right-12"
          >
            <span className="text-xs font-semibold leading-tight">
              Banyuasin
              <span className="mt-0.5 block text-[10px] font-normal text-[#4a6157]">
                Sumsel
              </span>
            </span>
          </motion.div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="absolute bottom-20 left-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#132a1e]/95 p-3 text-center text-white shadow-md sm:bottom-12 sm:left-14"
          >
            <span className="text-xs font-semibold leading-tight">
              Tersebar
              <span className="mt-0.5 block font-mono text-[#c5e87d]">
                20 Blok
              </span>
            </span>
          </motion.div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            }}
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="absolute right-6 bottom-6 -rotate-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#132a1e] shadow-md sm:right-10 sm:bottom-10"
          >
            Mutu Terukur · AgroPlan
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
