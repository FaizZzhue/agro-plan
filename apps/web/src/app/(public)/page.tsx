import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, FileText, ShieldAlert } from "lucide-react";
import { AreaAngledSection } from "@/components/public/area-angled-section";
import { ClipReveal } from "@/components/public/clip-reveal";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { BlurText } from "@/components/public/react-bits/blur-text";
import { CountUp } from "@/components/public/react-bits/count-up";
import { SpotlightCard } from "@/components/public/react-bits/spotlight-card";
import { ShapDivergingChart } from "@/components/public/shap-diverging-chart";
import { SustainabilityTabs } from "@/components/public/sustainability-tabs";
import { ValueChainExplorer } from "@/components/public/value-chain-explorer";
import {
  CALIBRATED_DATA_FOOTNOTE,
  COMPANY_PROFILE,
  DUAL_TRACK_PARTNERSHIP,
  FIELD_ARTICLES,
  HERO_SUPPLY_SAMPLE,
  MODEL_EVALUATION_SAMPLE,
  TBS_QUALITY_STANDARDS,
} from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "PT Bumi Sawit Mandiri" },
  description:
    "PT Bumi Sawit Mandiri mengelola perkebunan kelapa sawit dan pasokan Tandan Buah Segar (TBS) dengan dukungan perencanaan operasional digital AgroPlan.",
};

export default function HomePage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section className="relative flex min-h-[78vh] max-h-[720px] w-full items-end overflow-hidden bg-[#0d1f16]">
        <ParallaxHeroImage
          src="/images/hero-plantation.webp"
          alt="Hamparan perkebunan kelapa sawit PT Bumi Sawit Mandiri di bawah cahaya pagi"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#132a1e]/60 to-[#0d1f16]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-24 pb-8 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <BlurText
                as="h1"
                text="Pengelolaan Perkebunan Sawit Terukur untuk Kepastian Pasokan TBS Mitra."
                className="font-display text-[clamp(2.1rem,4.1vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
              />
              <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
                {COMPANY_PROFILE.name} mengoordinasikan siklus panen per blok,
                sortasi fraksi matang, serta jadwal distribusi armada ke PKS
                mitra dengan dukungan sistem perencanaan internal AgroPlan.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/kemitraan#skema"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c5e87d] px-6 py-3 text-sm font-semibold text-[#132a1e] transition-colors hover:bg-[#d5f098]"
                >
                  <span>Skema Kemitraan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/operasional"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <span>Profil Operasional</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-white backdrop-blur-md">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#c5e87d]">
                      AgroPlan ·{" "}
                      <span className="font-mono">
                        {HERO_SUPPLY_SAMPLE.blockCode}
                      </span>{" "}
                      ({HERO_SUPPLY_SAMPLE.period})
                    </p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white">
                      <CountUp to={76.57} decimals={2} suffix=" ton" />
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-white/75">Rentang 80%</p>
                    <p className="font-mono text-xs font-semibold tabular-nums text-white">
                      {HERO_SUPPLY_SAMPLE.lowerTon}–{HERO_SUPPLY_SAMPLE.upperTon}{" "}
                      ton
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 border-t border-white/15 pt-2 text-[11px] text-white/75">
                  {CALIBRATED_DATA_FOOTNOTE}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AreaAngledSection />

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                Rantai nilai terukur dari pemeliharaan kebun hingga PKS mitra
              </h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                Pilih tahapan untuk meninjau parameter yang dipantau, divisi
                penanggung jawab, dan keluaran operasionalnya.
              </p>
            </div>
            <Link
              href="/operasional#rantai-nilai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"
            >
              <span>Rincian Operasional</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ValueChainExplorer />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Spesifikasi & standar mutu Tandan Buah Segar (TBS)
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
              Parameter operasional yang dijaga dari TPH hingga pengiriman guna
              menahan kenaikan ALB/FFA dan menjaga kestabilan pasokan.
            </p>
          </div>
          <Link
            href="/operasional#mutu-tbs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"
          >
            <span>Tabel Standar Mutu</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <ClipReveal className="relative min-h-[280px] overflow-hidden rounded-3xl lg:col-span-5">
            <Image
              src="/images/ops-harvest.webp"
              alt="Tandan buah segar kelapa sawit tertata rapi untuk sortasi kematangan dan brondolan bersih"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/85 via-[#0d1f16]/20 to-transparent"
            />
            <div className="absolute inset-x-6 bottom-6 text-white">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                Sortasi Kematangan & Brondolan Bersih
              </h3>
              <p className="mt-1 text-xs leading-[1.6] text-[#dcebe5]">
                Pengawasan langsung di TPH untuk memastikan keseragaman fraksi
                matang serta pencatatan tren BJR antarperiode.
              </p>
            </div>
          </ClipReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {TBS_QUALITY_STANDARDS.slice(1).map((item) => (
              <div
                key={item.parameter}
                className="flex flex-col justify-between rounded-3xl bg-white p-6"
              >
                <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#132a1e]">
                  {item.parameter}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#425a4e]">
                  {item.target}
                </p>
                <p className="mt-3 border-t border-border pt-3 text-xs text-[#5c7268]">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Dual-track kemitraan: Plasma Terstruktur & Swadaya
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
              Pendampingan Best Management Practices (BMP), registrasi kode blok
              untuk ketertelusuran, serta perencanaan transisi replanting.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
            <div className="rounded-3xl bg-[#132a1e] p-7 text-white sm:p-8">
              <p className="text-xs font-semibold text-[#c5e87d]">
                {DUAL_TRACK_PARTNERSHIP.plasma.subtitle}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                {DUAL_TRACK_PARTNERSHIP.plasma.title}
              </h3>
              <ul className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm leading-[1.65] text-[#dcebe5]">
                {DUAL_TRACK_PARTNERSHIP.plasma.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#c5e87d]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#f2efe7] p-7 text-[#132a1e] sm:p-8">
              <p className="text-xs font-semibold text-[#1e4d36]">
                {DUAL_TRACK_PARTNERSHIP.swadaya.subtitle}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                {DUAL_TRACK_PARTNERSHIP.swadaya.title}
              </h3>
              <ul className="mt-5 space-y-3 border-t border-[#132a1e]/15 pt-5 text-sm leading-[1.65] text-[#354c41]">
                {DUAL_TRACK_PARTNERSHIP.swadaya.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <SpotlightCard className="rounded-[2rem] bg-[#132a1e] p-6 text-white sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-5">
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
                Dukungan analitik internal AgroPlan
              </h2>
              <p className="text-sm leading-[1.65] text-[#cde3da] sm:text-base">
                Evaluasi komparatif XGBoost melawan Random Forest pada data uji
                kronologis memastikan proyeksi bulanan dilengkapi penjelasan
                faktor SHAP yang transparan bagi manajemen.
              </p>

              <div className="grid grid-cols-2 gap-4 border-y border-white/15 py-4">
                {MODEL_EVALUATION_SAMPLE.map((model) => (
                  <div key={model.algorithm}>
                    <p className="text-xs font-semibold text-[#c5e87d]">
                      {model.algorithm}
                    </p>
                    <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                      R² {model.r2.toFixed(4).replace(".", ",")}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-[#b8d4c8]">
                      RMSE {model.rmse.toFixed(3).replace(".", ",")} ton
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/operasional#agroplan"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c5e87d] px-5 py-2.5 text-sm font-semibold text-[#132a1e] transition-colors hover:bg-[#d5f098]"
                >
                  <span>Lihat Evaluasi Lengkap</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-[11px] text-[#a8c8bb]">
                  {CALIBRATED_DATA_FOOTNOTE}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ShapDivergingChart variant="dark" />
            </div>
          </div>
        </SpotlightCard>
      </section>

      <section className="border-y border-border bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                Praktik agronomi & keberlanjutan di lapangan
              </h2>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                Disiplin lingkungan dan efisiensi sumber daya yang diterapkan
                konsisten lintas afdeling.
              </p>
            </div>
            <Link
              href="/keberlanjutan#lingkungan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132a1e] hover:text-[#1e4d36]"
            >
              <span>Halaman Keberlanjutan</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <SustainabilityTabs />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-6 sm:p-7 lg:col-span-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132a1e]">
                Warta & Catatan Lapangan
              </h2>
              <Link
                href="/informasi#warta"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e4d36] hover:text-[#132a1e]"
              >
                <span>Baca Semua</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-border">
              {FIELD_ARTICLES.map((article) => (
                <Link
                  key={article.id}
                  href="/informasi#warta"
                  className="group block py-4 transition-colors hover:bg-[#f7f6f2]/70"
                >
                  <p className="text-xs font-medium text-[#1e4d36]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[#132a1e] group-hover:text-[#1e4d36]">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-[#4a6157]">
                    {article.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
            <Link
              href="/informasi#dokumen"
              className="group flex flex-1 flex-col justify-between rounded-3xl bg-[#d7ee9e] p-6 text-[#132a1e] transition-transform hover:-translate-y-0.5"
            >
              <FileText className="h-6 w-6 text-[#132a1e]" aria-hidden="true" />
              <div className="mt-5">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                  Pusat Dokumen & Ringkasan
                </h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-[#284737]">
                  Telusuri ringkasan pedoman mutu, prinsip etika data, dan
                  templat contoh pencatatan CSV.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold">
                  <span>Buka Pusat Dokumen</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              href="/keberlanjutan#pengaduan"
              className="group flex flex-1 flex-col justify-between rounded-3xl bg-[#132a1e] p-6 text-white transition-transform hover:-translate-y-0.5"
            >
              <ShieldAlert
                className="h-6 w-6 text-[#c5e87d]"
                aria-hidden="true"
              />
              <div className="mt-5">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                  Kanal Pengaduan & Klarifikasi
                </h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-[#cde3da]">
                  Sampaikan laporan kendala operasional, lingkungan, atau
                  klarifikasi tata kelola secara langsung.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#c5e87d]">
                  <span>Akses Formulir Klarifikasi</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
