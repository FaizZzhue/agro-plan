import type { Metadata } from "next";
import Link from "next/link";
import { PublicHero } from "@/components/layout/public-hero";
import { CountUp } from "@/components/motion/count-up";
import { ExpandingScenicStrip } from "@/components/public/cards/ExpandingScenicStrip";
import { FloatingMosaicGallery } from "@/components/public/cards/FloatingMosaicGallery";
import { IsometricAxisDeck } from "@/components/public/cards/IsometricAxisDeck";
import { LayeredFolderDeck } from "@/components/public/cards/LayeredFolderDeck";
import { TiltedStepCards } from "@/components/public/cards/TiltedStepCards";
import { CALIBRATED_DATA_FOOTNOTE, COMPANY_PROFILE } from "@/constants/company";
import { HERO_SUPPLY_SAMPLE, MODEL_EVALUATION_SAMPLE, SHAP_OPERATIONAL_SAMPLE } from "@/constants/operations";
import { ISOMETRIC_WORKFLOW_STEPS, LAYERED_FOLDER_ITEMS, MOSAIC_GALLERY_ITEMS, SCENIC_ZONES, TILTED_QUALITY_STEPS } from "@/constants/public-cards-data";
import { AgroplanDarkShowcase } from "@/containers/home/agroplan-dark-showcase";
import { AreaAngledSection } from "@/containers/home/area-angled-section";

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
          <Link href="/kemitraan" className="inline-flex items-center justify-center rounded-full bg-[#c5e87d] px-6 py-3 text-sm font-semibold text-[#132a1e] hover:bg-[#d5f098]">Skema Kemitraan</Link>
          <Link href="/operasional" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20">Profil Operasional</Link>
        </div>
      </PublicHero>

      <AreaAngledSection />

      <ExpandingScenicStrip zones={SCENIC_ZONES} />

      <IsometricAxisDeck steps={ISOMETRIC_WORKFLOW_STEPS} />

      <TiltedStepCards items={TILTED_QUALITY_STEPS} />

      <AgroplanDarkShowcase
        models={MODEL_EVALUATION_SAMPLE}
        shapData={SHAP_OPERATIONAL_SAMPLE}
        blockCode={HERO_SUPPLY_SAMPLE.blockCode}
        period={HERO_SUPPLY_SAMPLE.period}
        baseValueTon={HERO_SUPPLY_SAMPLE.baseValueTon}
        predictedTon={HERO_SUPPLY_SAMPLE.predictedTon}
        footnote={CALIBRATED_DATA_FOOTNOTE}
      />

      <FloatingMosaicGallery photos={MOSAIC_GALLERY_ITEMS} />

      <LayeredFolderDeck sheets={LAYERED_FOLDER_ITEMS} />
    </div>
  );
}
