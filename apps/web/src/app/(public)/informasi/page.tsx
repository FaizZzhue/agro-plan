import type { Metadata } from "next";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { BlurText } from "@/components/public/react-bits/blur-text";
import {
  FieldArticleReader,
  ResourceLibrary,
} from "@/components/public/resource-library";
import { COMPANY_PROFILE } from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "Informasi & Dokumen" },
  description:
    "Pusat dokumen ringkasan kebijakan, standar operasional, templat contoh, serta warta dan catatan lapangan agronomi PT Bumi Sawit Mandiri.",
};

export default function InformasiPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section className="relative flex min-h-[44vh] max-h-[460px] w-full items-center overflow-hidden bg-[#0d1f16]">
        <ParallaxHeroImage
          src="/images/ops-transport.webp"
          alt="Jalur operasional perkebunan kelapa sawit PT Bumi Sawit Mandiri"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0d1f16]/95 via-[#132a1e]/75 to-[#1e4d36]/45"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <BlurText
              as="h1"
              text="Pusat dokumen operasional dan catatan lapangan agronomi."
              className="font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
            />
            <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
              Ringkasan pedoman mutu, metodologi analitik AgroPlan, templat
              contoh pencatatan, serta warta edukasi agronomi dari{" "}
              {COMPANY_PROFILE.name}.
            </p>
          </div>
        </div>
      </section>

      <section
        id="dokumen"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="mb-7 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
            Pusat Dokumen & Ringkasan
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
            Saring dokumen berdasarkan kategori dan buka pratinjau ringkasan
            langsung di tempat. Seluruh entri ditandai transparan sebagai{" "}
            <strong className="text-[#132a1e]">Ringkasan Web</strong> atau{" "}
            <strong className="text-[#132a1e]">Templat Contoh</strong>.
          </p>
        </div>

        <ResourceLibrary />
      </section>

      <section
        id="warta"
        className="scroll-mt-24 border-t border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Warta & Catatan Lapangan
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
              Artikel edukasi agronomi, mutu panen, dan tata kelola data
              produksi kelapa sawit. Pilih judul di sisi kiri untuk membaca
              uraian lengkap.
            </p>
          </div>

          <FieldArticleReader />
        </div>
      </section>
    </div>
  );
}
