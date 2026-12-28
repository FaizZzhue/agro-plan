import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModelComparisonChart } from "@/components/charts/model-comparison-chart";
import { PublicHero } from "@/components/layout/public-hero";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { CALIBRATED_DATA_FOOTNOTE } from "@/constants/company";
import { HERO_SUPPLY_SAMPLE, MODEL_EVALUATION_SAMPLE, QUALITY_NEXT_STAGES, SHAP_OPERATIONAL_SAMPLE } from "@/constants/operations";
import { ModelMetricsPanel } from "@/containers/operasional/model-metrics-panel";
import { RoadmapCarousel } from "@/containers/operasional/roadmap-carousel";
import { ShapPanelToggle } from "@/containers/operasional/shap-panel-toggle";

export const metadata: Metadata = {
  title: { absolute: "Kinerja & AgroPlan" },
  description: "Evaluasi komparatif XGBoost vs Random Forest, Explainable AI SHAP blok AFD1-B01, dan peta jalan tahap berikutnya pada sistem internal AgroPlan.",
};

export default function AnalitikAgroplanPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/hero-plantation.webp"
        imageAlt="Pemandangan udara perkebunan kelapa sawit yang dikelola dengan analitik AgroPlan"
        title="Kinerja pemodelan & analitik internal AgroPlan."
        subtitle="Evaluasi kronologis XGBoost vs Random Forest, penjelasan faktor non-teknis blok AFD1-B01, dan peta jalan penguatan operasional harian."
        align="right"
        breadcrumbs={[{ label: "Operasional", href: "/operasional" }, { label: "Kinerja & AgroPlan" }]}
      />
      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Komparasi performa model (period-level split)</h2>
            <p className="mt-1.5 text-sm leading-[1.65] text-[#4a6157]">Pembagian data penuh berdasarkan batas bulan untuk menghindari kebocoran informasi masa depan.</p>
          </div>
          <p className="text-xs font-medium text-[#4a6157]">{CALIBRATED_DATA_FOOTNOTE}</p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6"><ModelMetricsPanel models={MODEL_EVALUATION_SAMPLE} footnote={CALIBRATED_DATA_FOOTNOTE} /></div>
          <div className="lg:col-span-6"><ModelComparisonChart models={MODEL_EVALUATION_SAMPLE} footnote={CALIBRATED_DATA_FOOTNOTE} /></div>
        </div>

        <div className="mt-10">
          <SpotlightCard className="rounded-[2rem] bg-[#132a1e] p-6 text-white sm:p-8 lg:p-10">
            <ShapPanelToggle data={SHAP_OPERATIONAL_SAMPLE} blockCode={HERO_SUPPLY_SAMPLE.blockCode} period={HERO_SUPPLY_SAMPLE.period} baseValueTon={HERO_SUPPLY_SAMPLE.baseValueTon} predictedTon={HERO_SUPPLY_SAMPLE.predictedTon} footnote={CALIBRATED_DATA_FOOTNOTE} />
          </SpotlightCard>
        </div>
      </section>

      <section className="border-t border-border bg-white py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Kontrol mutu data & peta jalan tahap berikutnya</h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Validasi aktif dan rencana perluasan pencatatan harian (jembatan timbang digital, log waktu kerja pemanen, dan pemantauan restan TPH).</p>
            </div>
            <Link href="/kemitraan" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d36]"><span>Diskusikan Kebutuhan PKS</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <RoadmapCarousel items={QUALITY_NEXT_STAGES} />
        </div>
      </section>
    </div>
  );
}
