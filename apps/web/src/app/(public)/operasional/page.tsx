import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClipReveal } from "@/components/public/clip-reveal";
import { ModelComparisonChart } from "@/components/public/model-comparison-chart";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { BlurText } from "@/components/public/react-bits/blur-text";
import { CountUp } from "@/components/public/react-bits/count-up";
import { FadeContent } from "@/components/public/react-bits/fade-content";
import { SpotlightCard } from "@/components/public/react-bits/spotlight-card";
import {
  WorkflowCardSwap,
  type CarouselStageItem,
} from "@/components/public/react-bits/workflow-card-swap";
import { ShapPanelToggle } from "@/components/public/shap-panel-toggle";
import { ValueChainExplorer } from "@/components/public/value-chain-explorer";
import {
  CALIBRATED_DATA_FOOTNOTE,
  COMPANY_PROFILE,
  MODEL_EVALUATION_SAMPLE,
  TBS_QUALITY_STANDARDS,
} from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "Operasional" },
  description:
    "Rantai nilai kebun ke PKS, standar mutu TBS dan BJR, pengelolaan 20 blok afdeling, serta dukungan analitik AgroPlan di PT Bumi Sawit Mandiri.",
};

const ANCHOR_LINKS = [
  { label: "Rantai Nilai", href: "#rantai-nilai" },
  { label: "Standar Mutu TBS", href: "#mutu-tbs" },
  { label: "Pengelolaan 20 Blok", href: "#blok" },
  { label: "Analitik AgroPlan & SHAP", href: "#agroplan" },
] as const;

const QUALITY_AND_NEXT_STAGE: readonly CarouselStageItem[] = [
  {
    id: "anomaly-guard",
    status: "Aktif di AgroPlan",
    title: "Validasi Kewajaran Data",
    summary:
      "Aturan agronomi dan Isolation Forest menyaring catatan produksi mencurigakan sebelum disetujui supervisor lapangan, tanpa menghapus catatan asli.",
    metricLabel: "Status Modul",
    metricValue: "Berjalan & Teraudit",
  },
  {
    id: "weighbridge",
    status: "Tahap Berikutnya",
    title: "Integrasi Jembatan Timbang Digital",
    summary:
      "Pencatatan tiket timbang dua tahap (bruto, tara, refaksi, netto, dan BJR) untuk memperketat verifikasi tonase pengiriman ke PKS.",
    metricLabel: "Fokus Pengembangan",
    metricValue: "Verifikasi Tonase Harian",
  },
  {
    id: "worklogs",
    status: "Tahap Berikutnya",
    title: "Log Waktu Kerja Pemanen",
    summary:
      "Dokumentasi kehadiran, jam kerja efektif, dan produktivitas harian pemanen guna menyempurnakan kalibrasi kapasitas lapangan.",
    metricLabel: "Fokus Pengembangan",
    metricValue: "Kalibrasi Kapasitas Panen",
  },
  {
    id: "restan",
    status: "Tahap Berikutnya",
    title: "Pemantauan Restan TPH",
    summary:
      "Pelacakan TBS tertahan di TPH dan durasi bongkar di PKS agar potensi susut mutu pasca-panen semakin terkendali.",
    metricLabel: "Fokus Pengembangan",
    metricValue: "Pengendalian Mutu Pasca-Panen",
  },
];

export default function OperasionalPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section className="relative flex min-h-[44vh] max-h-[460px] w-full items-end overflow-hidden bg-[#0d1f16]">
        <ParallaxHeroImage
          src="/images/ops-harvest.webp"
          alt="Tandan buah segar kelapa sawit tertata rapi di titik pengumpulan hasil kebun"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#132a1e]/60 to-[#0d1f16]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-24 pb-8 sm:px-6 sm:pb-10 lg:px-8">
          <div className="ml-auto max-w-3xl text-left lg:text-right">
            <BlurText
              as="h1"
              text="Pengelolaan blok terstruktur dengan perencanaan berbasis data."
              className="font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
            />
            <p className="mt-3 text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
              Standar operasional {COMPANY_PROFILE.name} memadukan rantai nilai
              5 tahap, pengendalian mutu TBS & BJR, pemetaan 20 blok, dan
              dukungan analitik AgroPlan.
            </p>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b border-border bg-white/95 backdrop-blur-md">
        <nav
          aria-label="Navigasi bagian operasional"
          className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-6 px-4 py-3 text-xs font-semibold sm:px-6 sm:text-sm lg:px-8"
        >
          {ANCHOR_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#4a6157] transition-colors hover:text-[#132a1e]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <section
        id="rantai-nilai"
        className="scroll-mt-28 border-b border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Rantai nilai kebun hingga PKS mitra
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
              Lima tahapan kerja terkoordinasi yang memastikan mutu panen dan
              ketepatan distribusi armada.
            </p>
          </div>
          <ValueChainExplorer />
        </div>
      </section>

      <section
        id="mutu-tbs"
        className="scroll-mt-28 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="mb-7 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
            Standar mutu operasional TBS & BJR
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
            Parameter teknis yang diawasi dari piringan, TPH, hingga pengiriman
            untuk menjaga kesegaran buah dan menahan kenaikan ALB/FFA.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-border bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border bg-[#f7f6f2] text-xs font-semibold text-[#4a6157]">
              <tr>
                <th className="w-[28%] px-6 py-4">Parameter Operasional</th>
                <th className="w-[36%] px-6 py-4">Standar Pelaksanaan</th>
                <th className="w-[36%] px-6 py-4">Tujuan Mutu & Kinerja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TBS_QUALITY_STANDARDS.map((item) => (
                <tr key={item.parameter} className="align-top">
                  <td className="px-6 py-4 font-semibold text-[#132a1e]">
                    {item.parameter}
                  </td>
                  <td className="px-6 py-4 leading-[1.6] text-[#354c41]">
                    {item.target}
                  </td>
                  <td className="px-6 py-4 leading-[1.6] text-[#4a6157]">
                    {item.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="blok"
        className="scroll-mt-28 border-y border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
            <FadeContent className="flex flex-col justify-between rounded-3xl bg-[#f7f6f2] p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                  Pengelolaan 20 blok & pemetaan spasial internal
                </h2>
                <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                  Seluruh unit produksi diorganisasikan dalam 20 blok anonim
                  dengan pemantauan spasial internal dan segmentasi umur tanaman
                  7–22 tahun agar evaluasi ton/ha lebih objektif.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5">
                <div>
                  <p className="font-mono text-3xl font-semibold text-[#132a1e]">
                    <CountUp to={20} suffix=" Blok" />
                  </p>
                  <p className="mt-1 text-xs text-[#4a6157]">
                    Kode blok anonim untuk privasi lahan.
                  </p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-mono text-3xl font-semibold text-[#132a1e]">
                    <CountUp to={36} suffix=" Bulan" />
                  </p>
                  <p className="mt-1 text-xs text-[#4a6157]">
                    Histori produksi bulanan terverifikasi.
                  </p>
                </div>
              </div>
            </FadeContent>

            <ClipReveal
              delay={0.08}
              className="relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-7"
            >
              <Image
                src="/images/ops-transport.webp"
                alt="Armada truk pengangkut tandan buah segar melintasi jalur utama kebun kelapa sawit"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#0d1f16]/70 via-transparent to-transparent"
              />
              <div className="absolute top-5 right-5 rounded-full bg-[#c5e87d] px-4 py-2 text-xs font-semibold text-[#132a1e] shadow-md">
                Kode Blok Anonim · Privasi Terjaga
              </div>
              <div className="absolute bottom-5 left-5 max-w-sm rounded-2xl border border-white/15 bg-[#132a1e]/85 p-4 text-white backdrop-blur-md">
                <p className="text-xs font-semibold text-[#c5e87d]">
                  Koordinasi Armada
                </p>
                <p className="mt-1 text-xs leading-[1.6] text-[#dcebe5]">
                  Ritase truk dan tenaga pemanen dihitung dari estimasi volume
                  bulanan per blok untuk menekan penumpukan buah di TPH.
                </p>
              </div>
            </ClipReveal>
          </div>
        </div>
      </section>

      <section
        id="agroplan"
        className="scroll-mt-28 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Analitik AgroPlan & Explainable AI (SHAP)
            </h2>
            <p className="mt-1.5 text-sm leading-[1.65] text-[#4a6157]">
              Komparasi model XGBoost vs Random Forest (period-level split) dan
              penjelasan faktor non-teknis blok AFD1-B01.
            </p>
          </div>
          <p className="text-xs font-medium text-[#4a6157]">
            {CALIBRATED_DATA_FOOTNOTE}
          </p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-6">
            <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white p-4">
              <div>
                <p className="text-[11px] text-[#4a6157]">R² XGBoost</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]">
                  <CountUp to={0.9621} decimals={4} />
                </p>
              </div>
              <div className="border-l border-border pl-3">
                <p className="text-[11px] text-[#4a6157]">RMSE</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]">
                  <CountUp to={4.466} decimals={3} />
                </p>
              </div>
              <div className="border-l border-border pl-3">
                <p className="text-[11px] text-[#4a6157]">MAPE</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-[#132a1e]">
                  <CountUp to={3.808} decimals={3} suffix="%" />
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-[#f7f6f2] text-xs font-semibold text-[#4a6157]">
                  <tr>
                    <th className="px-4 py-3">Algoritma</th>
                    <th className="px-3 py-3 text-right">MAE</th>
                    <th className="px-3 py-3 text-right">RMSE</th>
                    <th className="px-3 py-3 text-right">MAPE</th>
                    <th className="px-4 py-3 text-right">R²</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {MODEL_EVALUATION_SAMPLE.map((row) => (
                    <tr key={row.algorithm}>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#132a1e]">
                          {row.algorithm}
                        </p>
                        <p className="text-xs text-[#4a6157]">{row.role}</p>
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                        {row.mae.toFixed(3).replace(".", ",")}
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                        {row.rmse.toFixed(3).replace(".", ",")}
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                        {row.mape.toFixed(3).replace(".", ",")}%
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#132a1e]">
                        {row.r2.toFixed(4).replace(".", ",")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-border bg-[#f7f6f2] px-4 py-2.5 text-xs text-[#4a6157]">
                {CALIBRATED_DATA_FOOTNOTE} · 713 baris bersih (574 latih, 139
                uji kronologis).
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ModelComparisonChart />
          </div>
        </div>

        <div className="mt-8">
          <SpotlightCard className="rounded-[2rem] bg-[#132a1e] p-6 text-white sm:p-8 lg:p-10">
            <ShapPanelToggle />
          </SpotlightCard>
        </div>
      </section>

      <section className="border-t border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                Kontrol mutu data & peta jalan tahap berikutnya
              </h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
                Gunakan tombol navigasi untuk menelusuri validasi aktif serta
                rencana penguatan pencatatan harian perusahaan.
              </p>
            </div>
            <Link
              href="/kemitraan#hubungi"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e4d36]"
            >
              <span>Diskusikan Kebutuhan PKS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <WorkflowCardSwap items={QUALITY_AND_NEXT_STAGE} />
        </div>
      </section>
    </div>
  );
}
