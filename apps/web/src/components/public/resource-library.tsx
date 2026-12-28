"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, Check, FileText, X } from "lucide-react";
import { FIELD_ARTICLES, RESOURCE_DOCUMENTS } from "@/lib/company-profile";

const DOC_CATEGORIES = [
  "Semua",
  "Kebijakan",
  "Operasional",
  "Analitik",
  "Kemitraan",
] as const;

type DocItem = (typeof RESOURCE_DOCUMENTS)[number];
type ArticleItem = (typeof FIELD_ARTICLES)[number];

export function ResourceLibrary() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    React.useState<(typeof DOC_CATEGORIES)[number]>("Semua");
  const [previewDoc, setPreviewDoc] = React.useState<DocItem | null>(null);

  const filteredDocs = React.useMemo(() => {
    if (selectedCategory === "Semua") return RESOURCE_DOCUMENTS;
    return RESOURCE_DOCUMENTS.filter((doc) => doc.category === selectedCategory);
  }, [selectedCategory]);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setPreviewDoc(null);
    }
    if (previewDoc) {
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
  }, [previewDoc]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {DOC_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={
                active
                  ? "rounded-full bg-[#132a1e] px-4 py-2 text-xs font-semibold text-white"
                  : "rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-[#4a6157] transition-colors hover:border-[#132a1e] hover:text-[#132a1e]"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#1e4d36]">
                  {doc.category}
                </span>
                <span className="rounded-full bg-[#f2efe7] px-2.5 py-0.5 text-[11px] font-medium text-[#132a1e]">
                  {doc.status}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#132a1e]">
                {doc.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
                {doc.summary}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="font-mono text-xs text-[#5c7268]">
                Edisi {doc.updated}
              </span>
              <button
                type="button"
                onClick={() => setPreviewDoc(doc)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132a1e] hover:text-[#1e4d36]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Baca Ringkasan</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {previewDoc ? (
          <motion.div
            key="doc-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={previewDoc.title}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#1e4d36]">
                    {previewDoc.category} · {previewDoc.status}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-[#132a1e]">
                    {previewDoc.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Tutup ringkasan dokumen"
                  className="rounded-full p-2 text-[#4a6157] hover:bg-muted hover:text-[#132a1e]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-[1.65] text-[#425a4e] sm:text-base">
                {previewDoc.summary}
              </p>

              <div className="mt-5 rounded-2xl bg-[#f7f6f2] p-5">
                <p className="text-xs font-semibold text-[#132a1e]">
                  Poin Utama Ringkasan
                </p>
                <ul className="mt-3 space-y-2.5">
                  {previewDoc.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#132a1e]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-xs text-[#5c7268]">
                Status dokumen: <strong>{previewDoc.status}</strong> (edisi{" "}
                <span className="font-mono">{previewDoc.updated}</span>). Tidak
                menggunakan berkas unduhan palsu pada lingkungan pratinjau.
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function FieldArticleReader() {
  const prefersReducedMotion = useReducedMotion();
  const [openArticle, setOpenArticle] = React.useState<ArticleItem | null>(
    FIELD_ARTICLES[0] ?? null
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="space-y-3 lg:col-span-5">
        {FIELD_ARTICLES.map((article) => {
          const isSelected = openArticle?.id === article.id;
          return (
            <button
              key={article.id}
              type="button"
              onClick={() => setOpenArticle(article)}
              className={
                isSelected
                  ? "w-full rounded-3xl bg-[#132a1e] p-5 text-left text-white transition-colors"
                  : "w-full rounded-3xl border border-border bg-white p-5 text-left text-[#132a1e] transition-colors hover:bg-[#f7f6f2]"
              }
            >
              <p
                className={
                  isSelected
                    ? "text-xs font-medium text-[#c5e87d]"
                    : "text-xs font-medium text-[#1e4d36]"
                }
              >
                {article.category} · {article.readTime}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-[-0.02em]">
                {article.title}
              </h3>
              <p
                className={
                  isSelected
                    ? "mt-2 text-xs leading-[1.6] text-[#cde3da]"
                    : "mt-2 text-xs leading-[1.6] text-[#4a6157]"
                }
              >
                {article.excerpt}
              </p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          {openArticle ? (
            <motion.article
              key={openArticle.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-border bg-white p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1e4d36]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>
                  {openArticle.category} · {openArticle.readTime}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#132a1e]">
                {openArticle.title}
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-[1.7] text-[#354c41] sm:text-base">
                {openArticle.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.article>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
