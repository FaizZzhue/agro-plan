"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen } from "lucide-react";
import type { FieldArticle } from "@/types/public";

type FieldArticleReaderProps = { articles: readonly FieldArticle[] };

export function FieldArticleReader({ articles }: FieldArticleReaderProps) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = React.useState<FieldArticle | null>(articles[0] ?? null);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="space-y-3 lg:col-span-5">
        {articles.map((article) => {
          const isSelected = selected?.id === article.id;
          return (
            <button key={article.id} type="button" onClick={() => setSelected(article)} className={isSelected ? "w-full rounded-3xl bg-[#132a1e] p-5 text-left text-white" : "w-full rounded-3xl border border-border bg-white p-5 text-left text-[#132a1e] hover:bg-[#f7f6f2]"}>
              <p className={isSelected ? "text-xs font-medium text-[#c5e87d]" : "text-xs font-medium text-[#1e4d36]"}>{article.category} · {article.readTime}</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-[-0.02em]">{article.title}</h3>
              <p className={isSelected ? "mt-2 text-xs leading-[1.6] text-[#cde3da]" : "mt-2 text-xs leading-[1.6] text-[#4a6157]"}>{article.excerpt}</p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.article key={selected.id} initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="rounded-3xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1e4d36]"><BookOpen className="h-4 w-4" aria-hidden="true" /><span>{selected.category} · {selected.readTime}</span></div>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#132a1e]">{selected.title}</h3>
              <div className="mt-5 space-y-4 text-sm leading-[1.7] text-[#354c41] sm:text-base">
                {selected.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </motion.article>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
