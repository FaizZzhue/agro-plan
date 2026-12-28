import Link from "next/link";
import { ArrowUpRight, FileText, ShieldAlert } from "lucide-react";
import type { FieldArticle } from "@/types/public";

type WartaQuicklinksProps = { articles: readonly FieldArticle[] };

export function WartaQuicklinksSection({ articles }: WartaQuicklinksProps) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl bg-white p-6 sm:p-7 lg:col-span-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132a1e]">Warta & Catatan Lapangan</h2>
            <Link href="/kemitraan/warta" className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e4d36] hover:text-[#132a1e]">
              <span>Baca Semua</span><ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {articles.map((article) => (
              <Link key={article.id} href="/kemitraan/warta" className="group block py-4 hover:bg-[#f7f6f2]/70">
                <p className="text-xs font-medium text-[#1e4d36]">{article.category} · {article.readTime}</p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#132a1e] group-hover:text-[#1e4d36]">{article.title}</h3>
                <p className="mt-1 text-sm leading-[1.6] text-[#4a6157]">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
          <Link href="/kemitraan/dokumen" className="group flex flex-1 flex-col justify-between rounded-3xl bg-[#d7ee9e] p-6 text-[#132a1e] transition-transform hover:-translate-y-0.5">
            <FileText className="h-6 w-6 text-[#132a1e]" aria-hidden="true" />
            <div className="mt-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Pusat Dokumen</h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-[#284737]">Telusuri ringkasan pedoman mutu, prinsip etika data, dan templat contoh pencatatan CSV.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold"><span>Buka Pusat Dokumen</span><ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
            </div>
          </Link>
          <Link href="/keberlanjutan" className="group flex flex-1 flex-col justify-between rounded-3xl bg-[#132a1e] p-6 text-white transition-transform hover:-translate-y-0.5">
            <ShieldAlert className="h-6 w-6 text-[#c5e87d]" aria-hidden="true" />
            <div className="mt-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Kanal Pengaduan & Klarifikasi</h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-[#cde3da]">Sampaikan laporan kendala operasional, lingkungan, atau klarifikasi tata kelola secara langsung.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#c5e87d]"><span>Ke Halaman Keberlanjutan</span><ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
