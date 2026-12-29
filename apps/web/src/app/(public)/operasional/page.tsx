import type { Metadata } from "next";
import Link from "next/link";
import { PublicHero } from "@/components/layout/public-hero";
import { FannedPortraitDeck } from "@/components/public/cards/FannedPortraitDeck";
import { OrbitalRingGallery } from "@/components/public/cards/OrbitalRingGallery";
import { TopographyCrosshairCard } from "@/components/public/cards/TopographyCrosshairCard";
import { COMPANY_PROFILE } from "@/constants/company";
import { TOPOGRAPHY_SITES } from "@/constants/public-cards-original";
import { BLOCK_CLUSTER_CARDS, ORBITAL_FACTORS } from "@/constants/public-cards-stage2";

export const metadata: Metadata = {
  title: { absolute: "Operasional" },
  description: "Pengawasan spasial 20 blok afdeling anonim, ekosistem variabel panen, standar mutu TBS, serta dukungan analitik AgroPlan di PT Bumi Sawit Mandiri.",
};

export default function OperasionalPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/ops-harvest.webp"
        imageAlt="Tandan buah segar kelapa sawit tertata rapi di titik pengumpulan hasil kebun"
        title="Pengelolaan blok terstruktur dengan perencanaan berbasis data."
        subtitle={`Standar operasional ${COMPANY_PROFILE.name} memadukan pengawasan spasial 20 blok afdeling, pengendalian mutu TBS, serta analitik AgroPlan.`}
        align="right"
      />

      <TopographyCrosshairCard sites={TOPOGRAPHY_SITES} />

      <FannedPortraitDeck clusters={BLOCK_CLUSTER_CARDS} />

      <OrbitalRingGallery factors={ORBITAL_FACTORS} />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/operasional/agroplan" className="group flex flex-col justify-between rounded-3xl bg-[#132a1e] p-7 text-white transition-transform hover:-translate-y-0.5 sm:p-8">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">Kinerja &amp; AgroPlan</h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#cde3da]">Pelajari evaluasi komparatif XGBoost vs Random Forest, grafik diverging SHAP blok AFD1-B01, serta peta jalan jembatan timbang dan log kerja pemanen.</p>
          </Link>
          <Link href="/operasional/mutu-tbs" className="group flex flex-col justify-between rounded-3xl bg-[#c5e87d] p-7 text-[#132a1e] transition-transform hover:-translate-y-0.5 sm:p-8">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">Standar Mutu TBS</h3>
            <p className="mt-3 text-sm leading-[1.65] text-[#1f4030]">Tinjau matriks kriteria kematangan buah, pengutipan brondolan bersih, disiplin waktu angkut untuk menahan ALB/FFA, pemantauan BJR, dan audit data.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
