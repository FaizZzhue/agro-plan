import type { Metadata } from "next";
import Link from "next/link";
import { PartnershipForm } from "@/components/forms/partnership-form";
import { PublicHero } from "@/components/layout/public-hero";
import { FannedTrioDeck } from "@/components/public/cards/FannedTrioDeck";
import { COMPANY_PROFILE, SEGMENTED_CONTACTS } from "@/constants/company";
import { PARTNER_FAQ_ITEMS } from "@/constants/informasi";
import { FANNED_TRIO_SCHEMES } from "@/constants/public-cards-stage4";
import { FaqAccordion } from "@/containers/informasi/faq-accordion";
import { SegmentedContactList } from "@/containers/informasi/segmented-contact-list";

export const metadata: Metadata = {
  title: { absolute: "Kemitraan" },
  description: "Skema kemitraan pasokan TBS terjadwal, kolaborasi logistik, riset agronomi, FAQ calon mitra, serta kontak resmi PT Bumi Sawit Mandiri.",
};

export default function KemitraanPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/partnership-banner.webp"
        imageAlt="Barisan perkebunan kelapa sawit PT Bumi Sawit Mandiri pada cahaya pagi"
        title="Membangun kerja sama pasokan TBS yang terukur dan jangka panjang."
        subtitle={`${COMPANY_PROFILE.name} terbuka menjalin kemitraan strategis bersama pabrik kelapa sawit (PKS), pembeli korporat, mitra logistik, dan lembaga riset agronomi.`}
      />

      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Skema kemitraan B2B &amp; kolaborasi</h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Klik kartu kiri atau kanan untuk membawanya ke tengah dan meninjau syarat serta alur awal kerja sama.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#132a1e]">
            <Link href="/kemitraan/dokumen" className="inline-flex items-center hover:text-[#1e4d36]">Pusat Dokumen</Link>
            <Link href="/kemitraan/warta" className="inline-flex items-center hover:text-[#1e4d36]">Warta Lapangan</Link>
          </div>
        </div>
        <FannedTrioDeck schemes={FANNED_TRIO_SCHEMES} />
      </section>

      <section className="border-y border-border bg-white py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Pertanyaan calon mitra</h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Jawaban ringkas seputar penjadwalan pasokan, penjagaan mutu, privasi data, dan kunjungan kebun.</p>
            </div>
            <div className="lg:col-span-8"><FaqAccordion items={PARTNER_FAQ_ITEMS} /></div>
          </div>
        </div>
      </section>

      <section id="formulir-kemitraan" className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SegmentedContactList contacts={SEGMENTED_CONTACTS} address={COMPANY_PROFILE.regionAddress} officeHours={COMPANY_PROFILE.contact.officeHours} note={COMPANY_PROFILE.contact.note} />
          </div>
          <div className="lg:col-span-7"><PartnershipForm /></div>
        </div>
      </section>
    </div>
  );
}
