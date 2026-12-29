import type { Metadata } from "next";
import { ModelComparisonChart } from "@/components/charts/model-comparison-chart";
import { PublicHero } from "@/components/layout/public-hero";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { BridgeFloatingDeck } from "@/components/public/cards/BridgeFloatingDeck";
import { CascadeShowcaseDeck } from "@/components/public/cards/CascadeShowcaseDeck";
import { PerforatedSlipCard } from "@/components/public/cards/PerforatedSlipCard";
import { SplitFlapMetricCard } from "@/components/public/cards/SplitFlapMetricCard";
import { CALIBRATED_DATA_FOOTNOTE } from "@/constants/company";
import { HERO_SUPPLY_SAMPLE, MODEL_EVALUATION_SAMPLE, SHAP_OPERATIONAL_SAMPLE } from "@/constants/operations";
import { SPLIT_FLAP_MODELS } from "@/constants/public-cards-original";
import { BRIDGE_ROADMAP_ITEMS, CASCADE_MODEL_CARDS } from "@/constants/public-cards-stage3";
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

      <section className="mx-auto w-full max-w-[1440px] overflow-x-clip px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Pilar evaluasi model &amp; validasi data</h2>
            <p className="mt-1.5 text-sm leading-[1.65] text-[#4a6157]">Pembagian data penuh berdasarkan batas bulan untuk menghindari kebocoran informasi masa depan.</p>
          </div>
          <p className="text-xs font-medium text-[#4a6157]">{CALIBRATED_DATA_FOOTNOTE}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SplitFlapMetricCard models={SPLIT_FLAP_MODELS} footnote={CALIBRATED_DATA_FOOTNOTE} />
          </div>
          <div className="lg:col-span-5">
            <PerforatedSlipCard footnote={CALIBRATED_DATA_FOOTNOTE} />
          </div>
        </div>

        <div className="mt-10">
          <CascadeShowcaseDeck cards={CASCADE_MODEL_CARDS} footnote={CALIBRATED_DATA_FOOTNOTE} />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <ModelComparisonChart models={MODEL_EVALUATION_SAMPLE} footnote={CALIBRATED_DATA_FOOTNOTE} />
          </div>
          <div className="lg:col-span-7">
            <SpotlightCard className="rounded-[2rem] bg-[#132a1e] p-6 text-white sm:p-8">
              <ShapPanelToggle
                data={SHAP_OPERATIONAL_SAMPLE}
                blockCode={HERO_SUPPLY_SAMPLE.blockCode}
                period={HERO_SUPPLY_SAMPLE.period}
                baseValueTon={HERO_SUPPLY_SAMPLE.baseValueTon}
                predictedTon={HERO_SUPPLY_SAMPLE.predictedTon}
                footnote={CALIBRATED_DATA_FOOTNOTE}
              />
            </SpotlightCard>
          </div>
        </div>
      </section>

      <BridgeFloatingDeck items={BRIDGE_ROADMAP_ITEMS} />
    </div>
  );
}
