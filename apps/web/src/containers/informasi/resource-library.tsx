"use client";

import * as React from "react";
import { FileText } from "lucide-react";
import { DocPreviewModal } from "@/containers/informasi/doc-preview-modal";
import type { ResourceDocument } from "@/types/public";

const CATEGORIES = ["Semua", "Kebijakan", "Operasional", "Analitik", "Kemitraan"] as const;

type ResourceLibraryProps = { documents: readonly ResourceDocument[] };

export function ResourceLibrary({ documents }: ResourceLibraryProps) {
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("Semua");
  const [previewDoc, setPreviewDoc] = React.useState<ResourceDocument | null>(null);
  const filtered = React.useMemo(() => (category === "Semua" ? documents : documents.filter((d) => d.category === category)), [category, documents]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button key={cat} type="button" onClick={() => setCategory(cat)} className={category === cat ? "rounded-full bg-[#132a1e] px-4 py-2 text-xs font-semibold text-white" : "rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-[#4a6157] hover:border-[#132a1e] hover:text-[#132a1e]"}>{cat}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {filtered.map((doc) => (
          <div key={doc.id} className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6 transition-shadow hover:shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#1e4d36]">{doc.category}</span>
                <span className="rounded-full bg-[#f2efe7] px-2.5 py-0.5 text-[11px] font-medium text-[#132a1e]">{doc.status}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#132a1e]">{doc.title}</h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">{doc.summary}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="font-mono text-xs text-[#5c7268]">Edisi {doc.updated}</span>
              <button type="button" onClick={() => setPreviewDoc(doc)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132a1e] hover:text-[#1e4d36]"><FileText className="h-3.5 w-3.5" aria-hidden="true" /><span>Baca Ringkasan</span></button>
            </div>
          </div>
        ))}
      </div>

      <DocPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </div>
  );
}
