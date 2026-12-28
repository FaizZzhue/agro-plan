import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DivisionGalleryAccordion } from "@/components/public/division-gallery-accordion";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { BlurText } from "@/components/public/react-bits/blur-text";
import { FadeContent } from "@/components/public/react-bits/fade-content";
import { ScrollProgressTimeline } from "@/components/public/scroll-progress-timeline";
import { COMPANY_PROFILE } from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "Tentang Kami" },
  description:
    "Profil PT Bumi Sawit Mandiri di Kabupaten Banyuasin, visi dan misi korporat, struktur tata kelola 4 divisi, serta transformasi operasional digital dengan AgroPlan.",
};

const COMPANY_MISSIONS = [
  "Mengelola blok kebun kelapa sawit secara disiplin untuk menghasilkan pasokan TBS yang konsisten mutunya.",
  "Menjalankan perencanaan panen, alokasi tenaga pemanen, dan jadwal armada berbasis data historis terukur.",
  "Menjaga transparansi administrasi dan tata kelola lintas divisi demi membangun kepercayaan jangka panjang dengan mitra PKS.",
  "Meningkatkan efisiensi operasional secara bertahap melalui pemanfaatan sistem digital internal AgroPlan.",
] as const;

export default function TentangPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section
        id="profil"
        className="relative flex min-h-[44vh] max-h-[460px] w-full items-end overflow-hidden bg-[#0d1f16]"
      >
        <ParallaxHeroImage
          src="/images/about-estate.webp"
          alt="Area perkebunan kelapa sawit PT Bumi Sawit Mandiri dengan jalur inspeksi antarblok"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#132a1e]/60 to-[#0d1f16]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-24 pb-8 text-center sm:px-6 sm:pb-10 lg:px-8">
          <BlurText
            as="h1"
            text="Pengelolaan perkebunan modern yang berfokus pada keandalan pasokan."
            className="mx-auto max-w-4xl font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
          />
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
            Beroperasi di {COMPANY_PROFILE.location}, {COMPANY_PROFILE.name}{" "}
            menghadirkan pasokan TBS kelapa sawit yang terencana dan teraudit
            bagi mitra pabrik pengolahan.
          </p>
        </div>
      </section>

      <section
        id="visi-misi"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Profil, visi, dan misi korporasi
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4a6157]">
              Komitmen jangka panjang kami bertumpu pada disiplin panen per
              blok, integritas pelaporan, dan hubungan kemitraan yang
              transparan.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <FadeContent className="rounded-3xl bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1e4d36]">
                Visi Perusahaan
              </p>
              <p className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-[#132a1e] sm:text-2xl">
                Menjadi mitra perkebunan kelapa sawit yang tepercaya melalui
                pasokan TBS yang terencana, transparan, dan berkelanjutan.
              </p>
              <p className="mt-4 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                Kami memadukan pengalaman pengawasan lapangan dengan sistem
                perencanaan digital internal AgroPlan agar setiap komitmen
                volume ke PKS mitra didukung data yang dapat diverifikasi.
              </p>
            </FadeContent>

            <FadeContent delay={0.08} className="rounded-3xl bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1e4d36]">
                Misi Operasional
              </p>
              <ul className="mt-4 divide-y divide-border">
                {COMPANY_MISSIONS.map((mission) => (
                  <li
                    key={mission}
                    className="py-3.5 text-sm leading-[1.65] text-[#132a1e] sm:text-base"
                  >
                    {mission}
                  </li>
                ))}
              </ul>
            </FadeContent>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14">
        <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
          Nilai inti perusahaan
        </h2>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:gap-5">
          <div className="flex flex-col justify-between rounded-3xl bg-[#132a1e] p-6 text-white transition-all duration-300 sm:p-7 lg:flex-[1.3] lg:hover:flex-[1.55]">
            <p className="text-xs font-semibold text-[#c5e87d]">
              Komitmen Utama
            </p>
            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                Keandalan Pasokan
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#cde3da]">
                Menjaga ketepatan jadwal panen dan pengiriman TBS agar pabrik
                mitra memperoleh bahan baku sesuai kapasitas olah.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#c5e87d] p-6 text-[#132a1e] transition-all duration-300 sm:p-7 lg:flex-1 lg:hover:flex-[1.25] lg:[clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
            <p className="text-xs font-semibold text-[#132a1e]">
              Transparansi
            </p>
            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                Integritas Data
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#1f4030]">
                Setiap catatan produksi terdokumentasi, tervalidasi
                kewajarannya, dan memiliki jejak audit lintas divisi.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 text-[#132a1e] transition-all duration-300 sm:p-7 lg:flex-1 lg:hover:flex-[1.25]">
            <p className="text-xs font-semibold text-[#1e4d36]">
              Jangka Panjang
            </p>
            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                Keberlanjutan
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
                Menjaga daya dukung lahan dan efisiensi sumber daya dari musim
                ke musim.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="divisi"
        className="scroll-mt-24 border-y border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Struktur tata kelola empat divisi
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
              Arahkan kursor atau klik panel divisi untuk melihat cakupan
              tanggung jawab dan pemisahan wewenang operasional kami.
            </p>
          </div>

          <DivisionGalleryAccordion />
        </div>
      </section>

      <section
        id="digital"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Transformasi digital internal bersama AgroPlan
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
              Tahapan peralihan perusahaan dari pencatatan manual terpisah
              menuju tata kelola berbasis data terpadu.
            </p>
            <div className="mt-6">
              <Link
                href="/operasional#agroplan"
                className="inline-flex items-center gap-2 rounded-full bg-[#132a1e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e4d36]"
              >
                <span>Lihat Detail Operasional</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScrollProgressTimeline />
          </div>
        </div>
      </section>
    </div>
  );
}
