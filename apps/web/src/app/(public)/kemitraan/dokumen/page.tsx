import type { Metadata } from "next";
import { PublicHero } from "@/components/layout/public-hero";
import { TabbedCollectionFan } from "@/components/public/cards/TabbedCollectionFan";
import { RESOURCE_DOCUMENTS } from "@/constants/informasi";

export const metadata: Metadata = {
  title: { absolute: "Pusat Dokumen" },
  description: "Katalog ringkasan kebijakan mutu, standar operasional, metodologi AgroPlan, dan templat contoh pencatatan PT Bumi Sawit Mandiri.",
};

export default function PusatDokumenPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/about-estate.webp"
        imageAlt="Area perkebunan kelapa sawit PT Bumi Sawit Mandiri"
        title="Pusat dokumen & ringkasan operasional."
        subtitle="Saring dokumen berdasarkan kategori kebijakan, operasional, analitik, dan kemitraan dengan pratinjau ringkasan langsung tanpa tautan mati."
        align="center"
        breadcrumbs={[{ label: "Kemitraan", href: "/kemitraan" }, { label: "Pusat Dokumen" }]}
      />
      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Katalog ringkasan web &amp; templat contoh</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Seluruh entri ditandai secara transparan sebagai <strong className="text-[#132a1e]">Ringkasan Web</strong> atau <strong className="text-[#132a1e]">Templat Contoh</strong>.</p>
        </div>
        <TabbedCollectionFan documents={RESOURCE_DOCUMENTS} />
      </section>
    </div>
  );
}
