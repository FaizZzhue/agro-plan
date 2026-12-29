import type { Metadata } from "next";
import Link from "next/link";
import { PublicHero } from "@/components/layout/public-hero";
import { FannedPortraitDeck } from "@/components/public/cards/FannedPortraitDeck";
import { OrbitalRingGallery } from "@/components/public/cards/OrbitalRingGallery";
import { COMPANY_PROFILE } from "@/constants/company";
import { VALUE_CHAIN_STAGES } from "@/constants/operations";
import { BLOCK_CLUSTER_CARDS, ORBITAL_FACTORS } from "@/constants/public-cards-stage2";
import { ValueChainExplorer } from "@/containers/operasional/value-chain-explorer";

export const metadata: Metadata = {
  title: { absolute: "Operasional" },
  description: "Rantai nilai kebun ke PKS, pengelolaan 20 blok afdeling anonim, standar mutu TBS, serta dukungan analitik AgroPlan di PT Bumi Sawit Mandiri.",
};

export default function OperasionalPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/ops-harvest.webp"
        imageAlt="Tandan buah segar kelapa sawit tertata rapi di titik pengumpulan hasil kebun"
        title="Pengelolaan blok terstruktur dengan perencanaan berbasis data."
        subtitle={`Standar operasional ${COMPANY_PROFILE.name} memadukan rantai nilai lima tahap, pengelolaan 20 blok afdeling, pengendalian mutu TBS, serta analitik AgroPlan.`}
        align="right"
      />

      <section className="border-b border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Rantai nilai kebun hingga PKS mitra</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Lima tahapan kerja terkoordinasi yang memastikan mutu panen dan ketepatan distribusi armada.</p>
          </div>
          <ValueChainExplorer stages={VALUE_CHAIN_STAGES} />
        </div>
      </section>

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
