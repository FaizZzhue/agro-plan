import type { Metadata } from "next";
import { PublicHero } from "@/components/layout/public-hero";
import { CurvedArcFan } from "@/components/public/cards/CurvedArcFan";
import { EditorialCreamDeck } from "@/components/public/cards/EditorialCreamDeck";
import { LouverBlindCard } from "@/components/public/cards/LouverBlindCard";
import { OverlappingEmeraldTrio } from "@/components/public/cards/OverlappingEmeraldTrio";
import { LogoPhilosophyInteractive } from "@/components/public/LogoPhilosophyInteractive";
import { COMPANY_PROFILE } from "@/constants/company";
import { LOUVER_VISION_SLATS } from "@/constants/public-cards-original";
import { ARC_PRINCIPLES, CREAM_MILESTONES, EMERALD_DIVISIONS } from "@/constants/public-cards-stage2";

export const metadata: Metadata = {
  title: { absolute: "Tentang Kami" },
  description: "Profil PT Bumi Sawit Mandiri di Kabupaten Banyuasin, visi dan misi korporat, struktur tata kelola empat divisi, serta transformasi digital AgroPlan.",
};

export default function TentangPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/about-estate.webp"
        imageAlt="Area perkebunan kelapa sawit PT Bumi Sawit Mandiri dengan jalur inspeksi antarblok"
        title="Pengelolaan perkebunan modern yang berfokus pada keandalan pasokan."
        subtitle={`Beroperasi di ${COMPANY_PROFILE.location}, ${COMPANY_PROFILE.name} menghadirkan pasokan TBS kelapa sawit yang terencana dan teraudit bagi mitra pabrik pengolahan.`}
        align="center"
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Profil, visi, dan misi korporasi</h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4a6157]">{COMPANY_PROFILE.regionAddress}</p>
            <p className="mt-3 text-xs leading-[1.6] text-[#4a6157]">Klik bilah visi dan misi untuk membaca penerapan operasional di seluruh afdeling.</p>
          </div>
          <div className="lg:col-span-8">
            <LouverBlindCard slats={LOUVER_VISION_SLATS} />
          </div>
        </div>
      </section>

      <CurvedArcFan items={ARC_PRINCIPLES} />

      <OverlappingEmeraldTrio divisions={EMERALD_DIVISIONS} />

      <EditorialCreamDeck milestones={CREAM_MILESTONES} />

      <LogoPhilosophyInteractive />
    </div>
  );
}
