import type { Metadata } from "next";
import Link from "next/link";
import { PublicHero } from "@/components/layout/public-hero";
import { FadeContent } from "@/components/motion/fade-content";
import { LogoPhilosophyInteractive } from "@/components/public/LogoPhilosophyInteractive";
import { COMPANY_MISSIONS, COMPANY_PROFILE } from "@/constants/company";
import { DIGITAL_MILESTONES, GOVERNANCE_DIVISIONS } from "@/constants/directories";
import { CoreValuesRow } from "@/containers/perusahaan/core-values-row";
import { DigitalTimeline } from "@/containers/perusahaan/digital-timeline";
import { DivisionGallery } from "@/containers/perusahaan/division-gallery";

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
          </div>
          <div className="space-y-6 lg:col-span-8">
            <FadeContent className="rounded-3xl bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1e4d36]">Visi Perusahaan</p>
              <p className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#132a1e] sm:text-2xl">Menjadi mitra perkebunan kelapa sawit yang tepercaya melalui pasokan TBS yang terencana, transparan, dan berkelanjutan.</p>
              <p className="mt-4 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Kami memadukan pengalaman pengawasan lapangan dengan sistem perencanaan digital internal AgroPlan agar setiap komitmen volume ke PKS mitra didukung data yang dapat diverifikasi.</p>
            </FadeContent>
            <FadeContent delay={0.08} className="rounded-3xl bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1e4d36]">Misi Operasional</p>
              <ul className="mt-4 divide-y divide-border">
                {COMPANY_MISSIONS.map((mission) => <li key={mission} className="py-3.5 text-sm leading-[1.65] text-[#132a1e] sm:text-base">{mission}</li>)}
              </ul>
            </FadeContent>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-8 lg:pb-14">
        <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Nilai inti perusahaan</h2>
        <CoreValuesRow />
      </section>

      <section className="border-y border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Struktur tata kelola empat divisi</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Arahkan kursor atau klik panel divisi untuk melihat cakupan tanggung jawab dan pemisahan wewenang kami.</p>
          </div>
          <DivisionGallery divisions={GOVERNANCE_DIVISIONS} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Transformasi digital internal bersama AgroPlan</h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Tahapan peralihan perusahaan dari pencatatan manual terpisah menuju tata kelola berbasis data terpadu.</p>
            <div className="mt-6">
              <Link href="/operasional/agroplan" className="inline-flex items-center justify-center rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d36]">Lihat Kinerja & AgroPlan</Link>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-7 sm:p-9 lg:col-span-7"><DigitalTimeline milestones={DIGITAL_MILESTONES} /></div>
        </div>
      </section>

      <LogoPhilosophyInteractive />
    </div>
  );
}
