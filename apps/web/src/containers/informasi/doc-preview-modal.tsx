"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { useOutsideEscape } from "@/hooks/use-outside-escape";
import type { ResourceDocument } from "@/types/public";

type DocPreviewModalProps = { doc: ResourceDocument | null; onClose: () => void };

export function DocPreviewModal({ doc, onClose }: DocPreviewModalProps) {
  const reduced = useReducedMotion();
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  useOutsideEscape(dialogRef, onClose, doc !== null);

  return (
    <AnimatePresence>
      {doc ? (
        <motion.div key="doc-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <motion.div ref={dialogRef} initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }} role="dialog" aria-modal="true" aria-label={doc.title} className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold text-[#1e4d36]">{doc.category} · {doc.status}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-[#132a1e]">{doc.title}</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Tutup ringkasan dokumen" className="rounded-full p-2 text-[#4a6157] hover:bg-muted hover:text-[#132a1e]"><X className="h-5 w-5" aria-hidden="true" /></button>
            </div>
            <p className="mt-5 text-sm leading-[1.65] text-[#425a4e] sm:text-base">{doc.summary}</p>
            <div className="mt-5 rounded-2xl bg-[#f7f6f2] p-5">
              <p className="text-xs font-semibold text-[#132a1e]">Poin Utama Ringkasan</p>
              <ul className="mt-3 space-y-2.5">
                {doc.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#132a1e]"><Check className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-xs text-[#5c7268]">Status: <strong>{doc.status}</strong> (edisi <span className="font-mono">{doc.updated}</span>). Tidak menggunakan tautan PDF palsu.</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
