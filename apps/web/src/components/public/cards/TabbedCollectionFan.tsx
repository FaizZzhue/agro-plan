"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import type { ResourceDocument } from "@/types/public";

const DOC_TABS = ["Kebijakan", "Operasional", "Analitik", "Kemitraan"] as const;

export function TabbedCollectionFan({ documents }: { documents: readonly ResourceDocument[] }) {
  const reduced = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<(typeof DOC_TABS)[number]>("Kebijakan");
  const [previewDoc, setPreviewDoc] = useState<ResourceDocument | null>(null);

  const tabDocs = documents.filter((d) => d.category === activeTab);

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPreviewDoc(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewDoc]);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori koleksi dokumen">
        {DOC_TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`rounded-t-2xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36] ${isActive ? "bg-[#132A1E] text-white" : "bg-black/[0.06] text-[#132A1E] hover:bg-black/10"}`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="grid gap-5 md:grid-cols-2"
        >
          {tabDocs.map((doc, idx) => (
            <motion.button
              key={doc.id}
              type="button"
              onClick={() => setPreviewDoc(doc)}
              whileHover={reduced ? undefined : { y: -6, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
              className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 text-left shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EDE8DC] px-3 py-1 text-xs font-semibold text-[#132A1E]">{doc.status}</span>
                  <span className="font-mono text-xs text-[#4A6157]">{doc.updated}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#132A1E]">{doc.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#4A6157]">{doc.summary}</p>
              </div>
              <p className="mt-5 border-t border-border pt-4 text-xs font-semibold text-[#1E4D36]">Buka Pratinjau Ringkasan</p>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {previewDoc ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={previewDoc.title}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1f16]/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={reduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduced ? undefined : { scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#F7F6F2] p-7 text-[#132A1E] shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#1E4D36]">{previewDoc.category} · {previewDoc.status} · <span className="font-mono">{previewDoc.updated}</span></p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em]">{previewDoc.title}</h3>
                </div>
                <button type="button" onClick={() => setPreviewDoc(null)} aria-label="Tutup pratinjau dokumen" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#132A1E] hover:bg-[#132A1E] hover:text-white">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-[1.65] text-[#4A6157]">{previewDoc.summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-black/10 pt-5 text-sm text-[#132A1E]">
                {previewDoc.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4D36]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
