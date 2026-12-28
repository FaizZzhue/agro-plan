import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClipReveal } from "@/components/motion/clip-reveal";
import type { TbsQualityItem } from "@/types/public";

type TbsQualityBentoProps = { items: readonly TbsQualityItem[] };

export function TbsQualityBento({ items }: TbsQualityBentoProps) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Spesifikasi & standar mutu Tandan Buah Segar (TBS)</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Parameter operasional yang dijaga dari TPH hingga pengiriman guna menahan kenaikan ALB/FFA dan menjaga kestabilan pasokan.</p>
        </div>
        <Link href="/operasional/mutu-tbs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]">
          <span>Tabel Standar Mutu</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        <ClipReveal className="relative min-h-[280px] overflow-hidden rounded-3xl lg:col-span-5">
          <Image src="/images/ops-harvest.webp" alt="Tandan buah segar kelapa sawit tertata rapi untuk sortasi kematangan dan brondolan bersih" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/85 via-[#0d1f16]/20 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 text-white">
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">Sortasi Kematangan & Brondolan Bersih</h3>
            <p className="mt-1 text-xs leading-[1.6] text-[#dcebe5]">Pengawasan langsung di TPH untuk memastikan keseragaman fraksi matang serta pencatatan tren BJR antarperiode.</p>
          </div>
        </ClipReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
          {items.slice(1).map((item) => (
            <div key={item.parameter} className="flex flex-col justify-between rounded-3xl bg-white p-6">
              <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#132a1e]">{item.parameter}</h3>
              <p className="mt-2.5 text-sm leading-[1.6] text-[#425a4e]">{item.target}</p>
              <p className="mt-3 border-t border-border pt-3 text-xs text-[#5c7268]">{item.purpose}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
