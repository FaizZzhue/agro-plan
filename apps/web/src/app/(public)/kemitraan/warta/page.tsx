import type { Metadata } from "next";
import { PublicHero } from "@/components/layout/public-hero";
import { FIELD_ARTICLES } from "@/constants/informasi";
import { FieldArticleReader } from "@/containers/informasi/field-article-reader";

export const metadata: Metadata = {
  title: { absolute: "Warta Lapangan" },
  description: "Artikel edukasi agronomi, sinkronisasi panen dan armada, serta tata kelola audit data produksi kelapa sawit PT Bumi Sawit Mandiri.",
};

export default function WartaLapanganPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/sustainability-canopy.webp"
        imageAlt="Pemandangan kanopi kebun kelapa sawit PT Bumi Sawit Mandiri"
        title="Warta & catatan lapangan agronomi."
        subtitle="Bacaan praktis mengenai jeda curah hujan terhadap panen TBS, sinkronisasi siklus panen-armada, dan audit anomali catatan produksi."
        align="right"
        breadcrumbs={[{ label: "Kemitraan", href: "/kemitraan" }, { label: "Warta Lapangan" }]}
      />
      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Artikel edukasi agronomi & tata kelola</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Pilih judul di panel kiri untuk membaca pembahasan lengkap pada panel pembaca di sisi kanan.</p>
        </div>
        <FieldArticleReader articles={FIELD_ARTICLES} />
      </section>
    </div>
  );
}
