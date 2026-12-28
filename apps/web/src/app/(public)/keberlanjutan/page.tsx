import type { Metadata } from "next";
import { Check, Mail } from "lucide-react";
import { BeforeAfterToggle } from "@/components/public/before-after-toggle";
import { GrievanceForm } from "@/components/public/grievance-form";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { ParallaxPhotoFrame } from "@/components/public/parallax-photo-frame";
import { BlurText } from "@/components/public/react-bits/blur-text";
import { FadeContent } from "@/components/public/react-bits/fade-content";
import { SustainabilityTabs } from "@/components/public/sustainability-tabs";
import { COMPANY_PROFILE, DUAL_TRACK_PARTNERSHIP } from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "Keberlanjutan" },
  description:
    "Praktik agronomi dan lingkungan, kemitraan Plasma & Swadaya, ketertelusuran blok & etika data, serta mekanisme pengaduan PT Bumi Sawit Mandiri.",
};

const ZIGZAG_PILLARS = [
  {
    category: "Agronomi Terukur",
    title: "Agronomi & Efisiensi Sumber Daya",
    description:
      "Perencanaan pemupukan, tata air, serta kebijakan tanpa bakar (zero-burning) diterapkan per blok untuk menjaga daya dukung tanah dan kelembapan lahan jangka panjang.",
    image: "/images/about-estate.webp",
    alt: "Barisan perkebunan kelapa sawit terkelola dengan jalur inspeksi blok",
    maskClass: "rounded-t-[7rem] rounded-b-3xl",
    reverse: false,
  },
  {
    category: "Ketepatan Logistik",
    title: "Pengurangan Susut Pasca-Panen",
    description:
      "Penyelarasan kapasitas pemanen dan jadwal truk angkut dengan proyeksi panen bulanan membantu menekan risiko TBS tertahan terlalu lama di lapangan serta menjaga mutu bahan baku pangan.",
    image: "/images/ops-transport.webp",
    alt: "Truk pengangkut tandan buah segar melintasi jalan kebun menuju pabrik mitra",
    maskClass:
      "rounded-3xl lg:[clip-path:polygon(0_0,100%_0,93%_100%,0_100%)]",
    reverse: true,
  },
] as const;

const ETHICS_ROWS = [
  {
    title: "Ketertelusuran Kode Blok Anonim",
    body: "Setiap catatan produksi terhubung ke kode afdeling dan blok terstandar agar sumber TBS mudah ditelusuri sekaligus melindungi privasi informasi komersial lahan.",
  },
  {
    title: "Pendukung Keputusan Manusia",
    body: "Sistem internal AgroPlan membantu pengawasan dan perencanaan manajemen, sedangkan keputusan akhir di kebun tetap berada pada tim agronomis dan pengelola.",
  },
  {
    title: "Bukan Klaim Kausalitas Mutlak",
    body: "Nilai SHAP mencerminkan kontribusi statistik variabel terhadap angka proyeksi model, bukan klaim hubungan sebab-akibat agronomis mutlak.",
  },
] as const;

export default function KeberlanjutanPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section className="relative flex min-h-[44vh] max-h-[460px] w-full items-center overflow-hidden bg-[#0d1f16]">
        <ParallaxHeroImage
          src="/images/sustainability-canopy.webp"
          alt="Pemandangan udara kanopi perkebunan kelapa sawit berbatasan dengan zona penyangga alami dan sungai"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d1f16]/90 via-[#132a1e]/65 to-[#0d1f16]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-20 pb-8 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <BlurText
              as="h1"
              text="Disiplin operasional kebun untuk menjaga mutu bahan baku dan keberlangsungan lahan."
              className="font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
            />
            <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
              Bagi {COMPANY_PROFILE.name}, keberlanjutan diwujudkan melalui
              kebijakan tanpa bakar, pendampingan petani mitra, ketertelusuran
              blok, dan mekanisme pengaduan yang terbuka.
            </p>
          </div>
        </div>
      </section>

      <section
        id="lingkungan"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
            Agronomi & tanggung jawab lingkungan
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
            Penerapan zero-burning, pengendalian hama terpadu (IPM), tata air,
            dan efisiensi pemupukan lintas afdeling.
          </p>
        </div>

        <SustainabilityTabs />

        <div className="mt-12 space-y-10">
          {ZIGZAG_PILLARS.map((pillar) => (
            <FadeContent
              key={pillar.title}
              className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div
                className={
                  pillar.reverse
                    ? "order-2 lg:order-2 lg:col-span-6"
                    : "order-2 lg:order-1 lg:col-span-6"
                }
              >
                <p className="text-xs font-semibold text-[#1e4d36]">
                  {pillar.category}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#132a1e]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                  {pillar.description}
                </p>
              </div>

              <div
                className={
                  pillar.reverse
                    ? "order-1 lg:order-1 lg:col-span-6"
                    : "order-1 lg:order-2 lg:col-span-6"
                }
              >
                <ParallaxPhotoFrame
                  src={pillar.image}
                  alt={pillar.alt}
                  maskClass={pillar.maskClass}
                />
              </div>
            </FadeContent>
          ))}
        </div>
      </section>

      <section
        id="petani"
        className="scroll-mt-24 border-y border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
              Kemitraan Plasma & Swadaya
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
              Perbandingan dukungan pendampingan Best Management Practices
              (BMP), pencatatan kode blok, dan perencanaan replanting.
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

      <section
        id="traceability"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
            Ketertelusuran blok & etika analitik internal
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
            Penggunaan teknologi secara jujur dan proporsional untuk mendukung
            keahlian agronomis di lapangan.
          </p>
        </div>

        <div className="mt-8 divide-y divide-border border-y border-border">
          {ETHICS_ROWS.map((row) => (
            <div
              key={row.title}
              className="grid gap-3 px-2 py-6 transition-colors hover:bg-white lg:grid-cols-12 lg:items-baseline lg:px-4"
            >
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#132a1e] lg:col-span-4">
                {row.title}
              </h3>
              <p className="text-sm leading-[1.65] text-[#4a6157] lg:col-span-8 sm:text-base">
                {row.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <BeforeAfterToggle />
        </div>
      </section>

      <section
        id="pengaduan"
        className="scroll-mt-24 border-t border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                Mekanisme pengaduan & klarifikasi
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
                Mitra PKS, petani binaan, maupun masyarakat sekitar dapat
                menyampaikan laporan operasional, lingkungan, atau klarifikasi
                tata kelola secara langsung melalui kanal resmi ini.
              </p>

              <div className="mt-6 rounded-2xl border border-dashed border-[#132a1e]/25 bg-[#f7f6f2] p-5 text-xs text-[#4a6157]">
                <p className="flex items-center gap-2 font-semibold text-[#132a1e]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{COMPANY_PROFILE.contact.grievanceEmail}</span>
                </p>
                <p className="mt-2 leading-[1.6]">
                  Setiap laporan yang masuk dicatat oleh tim tata kelola untuk
                  verifikasi lapangan dan tanggapan tertulis.{" "}
                  {COMPANY_PROFILE.contact.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <GrievanceForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
