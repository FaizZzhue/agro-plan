import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicHero } from "@/components/layout/public-hero";
import { TBS_QUALITY_STANDARDS } from "@/constants/operations";
import { QualityTable } from "@/containers/operasional/quality-table";

export const metadata: Metadata = {
  title: { absolute: "Standar Mutu TBS" },
  description: "Standar kematangan buah, brondolan bersih, disiplin waktu angkut untuk menahan ALB/FFA, pemantauan BJR, dan audit data produksi PT Bumi Sawit Mandiri.",
};

export default function MutuTbsPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <PublicHero
        imageSrc="/images/ops-harvest.webp"
        imageAlt="Tandan buah segar kelapa sawit hasil panen tertata rapi untuk pemeriksaan mutu"
        title="Standar mutu Tandan Buah Segar & pengendalian BJR."
        subtitle="Pengawasan dari piringan, Tempat Pengumpulan Hasil (TPH), hingga pengiriman ke PKS untuk menjaga kesegaran buah dan menahan kenaikan ALB/FFA."
        align="center"
        breadcrumbs={[{ label: "Operasional", href: "/operasional" }, { label: "Standar Mutu TBS" }]}
      />
      <section className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Matriks parameter mutu operasional</h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">Setiap parameter diawasi pengawas lapangan dan dicatat dalam sistem internal untuk menjaga konsistensi kualitas kiriman.</p>
        </div>
        <QualityTable items={TBS_QUALITY_STANDARDS} />
        <div className="mt-8">
          <Link href="/operasional/agroplan" className="inline-flex items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d36]"><span>Lihat Kinerja & AgroPlan</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
