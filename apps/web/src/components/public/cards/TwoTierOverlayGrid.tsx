"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { WARTA_CATEGORIES, type WartaCategory, type WartaOverlayItem } from "@/constants/public-cards-stage4";

export function TwoTierOverlayGrid({ articles }: { articles: readonly WartaOverlayItem[] }) {
  const reduced = Boolean(useReducedMotion());
  const [category, setCategory] = useState<WartaCategory>("Semua");
  const [reader, setReader] = useState<WartaOverlayItem | null>(null);

  const visible = category === "Semua" ? articles : articles.filter((a) => a.category === category);
  const topTier = visible.filter((a) => a.tier === "top");
  const bottomTier = visible.filter((a) => a.tier === "bottom");

  useEffect(() => {
    if (!reader) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setReader(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reader]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori warta">
        {WARTA_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] sm:text-sm ${category === cat ? "bg-[#132A1E] text-white" : "bg-black/[0.06] text-[#132A1E] hover:bg-black/10"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Top Tier: Clean Captioned Photo Cards */}
      {topTier.length > 0 ? (
        <motion.div layout={!reduced} className="grid gap-6 md:grid-cols-2">
          {topTier.map((article) => (
            <motion.button
              key={article.id}
              type="button"
              layout={!reduced}
              onClick={() => setReader(article)}
              className="group overflow-hidden rounded-3xl bg-white text-left shadow-xs transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image src={article.imageSrc} alt={article.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: article.objectPosition }} />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-[#1E4D36]">{article.category} · {article.readTime}</p>
                <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#132A1E]">{article.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#4A6157]">{article.excerpt}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      ) : null}

      {/* Bottom Tier: Full-Bleed Photo Overlay Cards */}
      {bottomTier.length > 0 ? (
        <motion.div layout={!reduced} className="grid gap-6 md:grid-cols-2">
          {bottomTier.map((article) => (
            <motion.button
              key={article.id}
              type="button"
              layout={!reduced}
              onClick={() => setReader(article)}
              className="group relative min-h-[320px] overflow-hidden rounded-3xl text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
            >
              <Image src={article.imageSrc} alt={article.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: article.objectPosition }} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/92 via-[#0d1f16]/45 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white sm:p-8">
                <p className="text-xs font-semibold text-[#C6EE74]">{article.category} · {article.readTime}</p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug tracking-[-0.02em]">{article.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#dcebe5]">{article.excerpt}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      ) : null}

      {/* Article Reader Drawer / Modal */}
      <AnimatePresence>
        {reader ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={reader.title}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={() => setReader(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#0d1f16]/75 backdrop-blur-xs"
          >
            <motion.article
              initial={reduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F7F6F2] p-6 text-[#132A1E] shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4D36]">{reader.category} · {reader.readTime}</p>
                <button type="button" onClick={() => setReader(null)} aria-label="Tutup pembaca artikel" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#132A1E] hover:bg-[#132A1E] hover:text-white">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">{reader.title}</h3>
              <div className="relative mt-5 aspect-[16/9] w-full shrink-0 overflow-hidden rounded-2xl">
                <Image src={reader.imageSrc} alt={reader.imageAlt} fill sizes="560px" className="object-cover" style={{ objectPosition: reader.objectPosition }} />
              </div>
              <div className="mt-6 space-y-4 text-sm leading-[1.75] text-[#4A6157] sm:text-base">
                {reader.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
