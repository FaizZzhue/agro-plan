import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { GrievanceForm } from "@/components/forms/grievance-form";
import { PublicHero } from "@/components/layout/public-hero";
import { EditorialRibbonStrip } from "@/components/public/cards/EditorialRibbonStrip";
import { InspectionLensCard } from "@/components/public/cards/InspectionLensCard";
import { PinnedFloatCards } from "@/components/public/cards/PinnedFloatCards";
import { StickyCurtainStack } from "@/components/public/cards/StickyCurtainStack";
import { COMPANY_PROFILE } from "@/constants/company";
import { STICKY_CURTAIN_TRACKS } from "@/constants/public-cards-original";
import { PINNED_TRACE_CARDS, RIBBON_RITUALS } from "@/constants/public-cards-stage4";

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

      <section className="mx-auto w-full max-w-[1440px] overflow-x-clip px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Disiplin lapangan harian &amp; tanggung jawab lingkungan</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Pilih salah satu pilar praktik harian untuk melihat catatan teknis dan indikator pemantauannya.</p>
          </div>
          <EditorialRibbonStrip rituals={RIBBON_RITUALS} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-8 lg:pb-14">
        <div className="mb-7 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Pencatatan konvensional vs operasional terencana</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Geser lensa inspeksi atau gunakan kontrol keyboard untuk membandingkan alur kerja lama dan disiplin data AgroPlan.</p>
        </div>
        <InspectionLensCard />
      </section>

      <section className="border-y border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Kemitraan Plasma, Swadaya &amp; transisi replanting</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Gulir ke bawah untuk menelusuri tiga jalur pendampingan petani mitra dan keberlanjutan kebun.</p>
          </div>
          <StickyCurtainStack panels={STICKY_CURTAIN_TRACKS} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <PinnedFloatCards cards={PINNED_TRACE_CARDS} />
      </section>

      <section id="pengaduan" className="border-t border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Mekanisme pengaduan &amp; klarifikasi</h2>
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
