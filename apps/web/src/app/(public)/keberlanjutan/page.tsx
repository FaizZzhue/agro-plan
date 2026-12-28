import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { GrievanceForm } from "@/components/forms/grievance-form";
import { PublicHero } from "@/components/layout/public-hero";
import { COMPANY_PROFILE } from "@/constants/company";
import { COMPARISON_MODES, DUAL_TRACK_PARTNERSHIP, ETHICS_ROWS, SUSTAINABILITY_PRACTICES, SUSTAINABILITY_ZIGZAG } from "@/constants/sustainability";
import { BeforeAfterToggle } from "@/containers/keberlanjutan/before-after-toggle";
import { DualTrackCards } from "@/containers/keberlanjutan/dual-track-cards";
import { EthicsHairlineList } from "@/containers/keberlanjutan/ethics-hairline-list";
import { SustainabilityTabs } from "@/containers/keberlanjutan/sustainability-tabs";
import { ZigZagPillars } from "@/containers/keberlanjutan/zigzag-pillars";

export const metadata: Metadata = {
  title: { absolute: "Keberlanjutan" },
  description: "Praktik agronomi dan lingkungan, kemitraan Plasma & Swadaya, ketertelusuran blok & etika data, serta mekanisme pengaduan PT Bumi Sawit Mandiri.",
};

export default function KeberlanjutanPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/sustainability-canopy.webp"
        imageAlt="Pemandangan udara kanopi perkebunan kelapa sawit berbatasan dengan zona penyangga alami dan sungai"
        title="Disiplin operasional kebun untuk menjaga mutu bahan baku dan keberlangsungan lahan."
        subtitle={`Bagi ${COMPANY_PROFILE.name}, keberlanjutan diwujudkan melalui kebijakan tanpa bakar, pendampingan petani mitra, ketertelusuran blok, dan mekanisme pengaduan terbuka.`}
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Agronomi & tanggung jawab lingkungan</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Zero-burning, pengendalian hama terpadu (IPM), tata air, dan efisiensi pemupukan lintas afdeling.</p>
          </div>
          <SustainabilityTabs practices={SUSTAINABILITY_PRACTICES} />
        </div>
        <div className="mt-12"><ZigZagPillars pillars={SUSTAINABILITY_ZIGZAG} /></div>
      </section>

      <section className="border-y border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Kemitraan Plasma & Swadaya</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Pendampingan Best Management Practices (BMP), kode blok ketertelusuran, dan transisi replanting.</p>
          </div>
          <DualTrackCards plasma={DUAL_TRACK_PARTNERSHIP.plasma} swadaya={DUAL_TRACK_PARTNERSHIP.swadaya} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-7 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Ketertelusuran blok & etika analitik internal</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Transparansi asal buah berbasis kode blok anonim dengan kendali keputusan pada tim agronomis.</p>
        </div>
        <EthicsHairlineList rows={ETHICS_ROWS} />
        <div className="mt-10"><BeforeAfterToggle modes={COMPARISON_MODES} /></div>
      </section>

      <section className="border-t border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Mekanisme pengaduan & klarifikasi</h2>
              <p className="mt-3 text-sm leading-[1.65] text-[#4a6157]">Mitra PKS, petani binaan, maupun masyarakat sekitar dapat menyampaikan masukan atau klarifikasi operasional.</p>
              <div className="mt-6 rounded-2xl border border-dashed border-[#132a1e]/25 bg-[#f7f6f2] p-5 text-xs text-[#4a6157]">
                <p className="flex items-center gap-2 font-semibold text-[#132a1e]"><Mail className="h-4 w-4" aria-hidden="true" /><span>{COMPANY_PROFILE.contact.grievanceEmail}</span></p>
                <p className="mt-2 leading-[1.6]">{COMPANY_PROFILE.contact.officeHours}. {COMPANY_PROFILE.contact.note}</p>
              </div>
            </div>
            <div className="lg:col-span-7"><GrievanceForm /></div>
          </div>
        </div>
      </section>
    </div>
  );
}
