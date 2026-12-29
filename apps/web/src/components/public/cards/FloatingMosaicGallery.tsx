"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MosaicPhotoItem } from "@/constants/public-cards-data";

function OrbitTile({ item, index, reduced, progress, onOpen }: { item: MosaicPhotoItem; index: number; reduced: boolean; progress: ReturnType<typeof useScroll>["scrollYProgress"]; onOpen: (idx: number) => void }) {
  const y = useTransform(progress, [0, 1], reduced ? [0, 0] : [item.parallaxY, -item.parallaxY]);
  return (
    <motion.button
      type="button"
      style={{ y }}
      onClick={() => onOpen(index)}
      aria-label={`Lihat foto ${item.title}`}
      className={`group relative overflow-hidden rounded-2xl shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] ${item.aspectClass} lg:absolute ${item.desktopPosClass}`}
    >
      <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(max-width: 1024px) 50vw, 24vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: item.objectPosition }} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
      <span className="absolute inset-x-3 bottom-3 text-left text-xs font-semibold text-white">{item.title}</span>
    </motion.button>
  );
}

export function FloatingMosaicGallery({ photos }: { photos: readonly MosaicPhotoItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photos.length]);

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section ref={containerRef} className="overflow-x-clip border-y border-border bg-white py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="relative lg:min-h-[620px]">
          <div className="relative z-10 mx-auto max-w-lg text-center lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132A1E]">
              Aktivitas lapangan &amp; lingkungan perkebunan
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4A6157] sm:text-base">
              Potret keteraturan blok panen, infrastruktur jalan kebun, dan praktik keberlanjutan harian. Klik foto mana pun untuk membaca rincian aktivitas.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-0 lg:block">
            {photos.map((item, idx) => (
              <OrbitTile key={item.id} item={item} index={idx} reduced={reduced} progress={scrollYProgress} onOpen={setLightboxIdx} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f16]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduced ? undefined : { scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#F7F6F2] text-[#132A1E] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image src={activePhoto.imageSrc} alt={activePhoto.imageAlt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
                <button type="button" onClick={() => setLightboxIdx(null)} aria-label="Tutup pratinjau foto" className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#132A1E]/85 text-white hover:bg-[#132A1E]">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{activePhoto.category}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold">{activePhoto.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-[#4A6157]">{activePhoto.caption}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length))} aria-label="Foto sebelumnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronLeft className="h-4 w-4" aria-hidden="true" /></button>
                  <button type="button" onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i + 1) % photos.length))} aria-label="Foto berikutnya" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#132A1E] hover:bg-[#132A1E] hover:text-white"><ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
