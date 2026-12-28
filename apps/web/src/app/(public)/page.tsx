import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PublicHero } from "@/components/layout/public-hero";
import { CountUp } from "@/components/motion/count-up";
import { CALIBRATED_DATA_FOOTNOTE, COMPANY_PROFILE } from "@/constants/company";
import { FIELD_ARTICLES } from "@/constants/informasi";
import { HERO_SUPPLY_SAMPLE, MODEL_EVALUATION_SAMPLE, SHAP_OPERATIONAL_SAMPLE, TBS_QUALITY_STANDARDS, VALUE_CHAIN_STAGES } from "@/constants/operations";
import { DUAL_TRACK_PARTNERSHIP, SUSTAINABILITY_PRACTICES } from "@/constants/sustainability";
import { AgroplanDarkShowcase } from "@/containers/home/agroplan-dark-showcase";
import { AreaAngledSection } from "@/containers/home/area-angled-section";
import { TbsQualityBento } from "@/containers/home/tbs-quality-bento";
import { WartaQuicklinksSection } from "@/containers/home/warta-quicklinks-section";
import { DualTrackCards } from "@/containers/keberlanjutan/dual-track-cards";
import { SustainabilityTabs } from "@/containers/keberlanjutan/sustainability-tabs";
import { ValueChainExplorer } from "@/containers/operasional/value-chain-explorer";

export const metadata: Metadata = {
  title: { absolute: "PT Bumi Sawit Mandiri" },
  description: "PT Bumi Sawit Mandiri mengelola perkebunan kelapa sawit dan pasokan Tandan Buah Segar (TBS) dengan dukungan perencanaan operasional digital AgroPlan.",
};

export default function HomePage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/hero-plantation.webp"
        imageAlt="Hamparan perkebunan kelapa sawit PT Bumi Sawit Mandiri di bawah cahaya pagi"
        title="Pengelolaan Perkebunan Sawit Terukur untuk Kepastian Pasokan TBS Mitra."
        subtitle={`${COMPANY_PROFILE.name} mengoordinasikan siklus panen per blok, sortasi fraksi matang, serta jadwal distribusi armada ke PKS mitra dengan dukungan sistem perencanaan internal AgroPlan.`}
        aside={
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-white backdrop-blur-md">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-[#c5e87d]">AgroPlan · <span className="font-mono">{HERO_SUPPLY_SAMPLE.blockCode}</span> ({HERO_SUPPLY_SAMPLE.period})</p>
                <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white"><CountUp to={76.57} decimals={2} suffix=" ton" /></p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-white/75">Rentang 80%</p>
                <p className="font-mono text-xs font-semibold tabular-nums text-white">{HERO_SUPPLY_SAMPLE.lowerTon}–{HERO_SUPPLY_SAMPLE.upperTon} ton</p>
              </div>
            </div>
            <p className="mt-2.5 border-t border-white/15 pt-2 text-[11px] text-white/75">{CALIBRATED_DATA_FOOTNOTE}</p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/kemitraan" className="inline-flex items-center gap-2 rounded-full bg-[#c5e87d] px-6 py-3 text-sm font-semibold text-[#132a1e] hover:bg-[#d5f098]"><span>Skema Kemitraan</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/operasional" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"><span>Profil Operasional</span></Link>
        </div>
      </PublicHero>

      <AreaAngledSection />

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Rantai nilai terukur dari pemeliharaan kebun hingga PKS mitra</h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Pilih tahapan untuk meninjau parameter dipantau, divisi penanggung jawab, dan keluarannya.</p>
            </div>
            <Link href="/operasional" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"><span>Detail Operasional</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <ValueChainExplorer stages={VALUE_CHAIN_STAGES} />
        </div>
      </section>

      <TbsQualityBento items={TBS_QUALITY_STANDARDS} />

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Dual-track kemitraan: Plasma Terstruktur & Swadaya</h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Pendampingan Best Management Practices (BMP), registrasi kode blok, serta transisi replanting.</p>
            </div>
            <Link href="/keberlanjutan" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"><span>Halaman Keberlanjutan</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <DualTrackCards plasma={DUAL_TRACK_PARTNERSHIP.plasma} swadaya={DUAL_TRACK_PARTNERSHIP.swadaya} />
        </div>
      </section>

      <AgroplanDarkShowcase models={MODEL_EVALUATION_SAMPLE} shapData={SHAP_OPERATIONAL_SAMPLE} blockCode={HERO_SUPPLY_SAMPLE.blockCode} period={HERO_SUPPLY_SAMPLE.period} baseValueTon={HERO_SUPPLY_SAMPLE.baseValueTon} predictedTon={HERO_SUPPLY_SAMPLE.predictedTon} footnote={CALIBRATED_DATA_FOOTNOTE} />

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Praktik agronomi & keberlanjutan di lapangan</h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Disiplin lingkungan dan efisiensi sumber daya yang diterapkan konsisten lintas afdeling.</p>
            </div>
            <Link href="/keberlanjutan" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"><span>Selengkapnya</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <SustainabilityTabs practices={SUSTAINABILITY_PRACTICES} />
        </div>
      </section>

      <WartaQuicklinksSection articles={FIELD_ARTICLES} />
    </div>
  );
}
