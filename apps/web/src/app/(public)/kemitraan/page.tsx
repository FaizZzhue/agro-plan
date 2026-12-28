import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { ParallaxHeroImage } from "@/components/public/parallax-hero-image";
import { PartnershipForm } from "@/components/public/partnership-form";
import { BlurText } from "@/components/public/react-bits/blur-text";
import { FadeContent } from "@/components/public/react-bits/fade-content";
import { TiltedCard } from "@/components/public/react-bits/tilted-card";
import { COMPANY_PROFILE, SEGMENTED_CONTACTS } from "@/lib/company-profile";

export const metadata: Metadata = {
  title: { absolute: "Kemitraan" },
  description:
    "Skema kemitraan pasokan TBS terjadwal, kolaborasi logistik, riset agronomi, FAQ calon mitra, dan formulir kontak resmi PT Bumi Sawit Mandiri.",
};

const PARTNERSHIP_SCHEMES = [
  {
    tag: "PKS & Pembeli Korporat",
    title: "Pasokan TBS Terjadwal",
    description:
      "Kerja sama pasokan Tandan Buah Segar bulanan maupun jangka panjang bagi pabrik kelapa sawit (PKS) dan pembeli korporat dengan proyeksi volume terukur.",
    surface: "bg-[#132a1e] text-white",
    tagColor: "text-[#c5e87d]",
    descColor: "text-[#cde3da]",
    span: "lg:col-span-5",
  },
  {
    tag: "Sinergi Distribusi",
    title: "Kolaborasi Logistik & Operasional",
    description:
      "Sinergi penjadwalan armada angkut dan koordinasi bongkar muat agar ritase pengiriman selaras dengan ritme panen kebun dan kapasitas olah PKS.",
    surface: "bg-[#c5e87d] text-[#132a1e]",
    tagColor: "text-[#132a1e]",
    descColor: "text-[#1f4030]",
    span: "lg:col-span-4",
  },
  {
    tag: "Lembaga & Agronomi",
    title: "Kemitraan Riset & Uji Coba Agronomi",
    description:
      "Kolaborasi bersama lembaga penelitian untuk pengkajian produktivitas blok dan kalibrasi praktik budidaya berkelanjutan.",
    surface: "bg-white text-[#132a1e]",
    tagColor: "text-[#1e4d36]",
    descColor: "text-[#4a6157]",
    span: "lg:col-span-3",
  },
] as const;

export default function KemitraanPage() {
  return (
    <div className="bg-[#f7f6f2]">
      <section className="relative flex min-h-[44vh] max-h-[460px] w-full items-end overflow-hidden bg-[#0d1f16]">
        <ParallaxHeroImage
          src="/images/partnership-banner.webp"
          alt="Barisan perkebunan kelapa sawit PT Bumi Sawit Mandiri di bawah cahaya pagi"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1f16]/90 via-[#132a1e]/60 to-[#0d1f16]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-24 pb-8 sm:px-6 sm:pb-10 lg:px-8">
          <div className="max-w-3xl">
            <BlurText
              as="h1"
              text="Membangun kerja sama pasokan TBS yang terukur dan jangka panjang."
              className="font-display text-[clamp(1.9rem,3.6vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
            />
            <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-[#dcebe5] sm:text-base">
              {COMPANY_PROFILE.name} terbuka untuk menjalin kemitraan strategis
              bersama pabrik kelapa sawit (PKS), pembeli korporat, mitra
              logistik, serta lembaga riset agronomi.
            </p>
          </div>
        </div>
      </section>

      <section
        id="skema"
        className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
            Skema kemitraan B2B & kolaborasi
          </h2>
          <p className="mt-2 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
            Tiga jalur kerja sama fleksibel yang didukung transparansi proyeksi,
            pencatatan teraudit, dan komunikasi satu pintu.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {PARTNERSHIP_SCHEMES.map((scheme, idx) => (
            <FadeContent
              key={scheme.title}
              delay={idx * 0.07}
              className={scheme.span}
            >
              <TiltedCard maxTilt={3} scaleOnHover={1.012} className="h-full">
                <div
                  className={`flex h-full min-h-[220px] flex-col justify-between rounded-3xl p-6 sm:p-7 ${scheme.surface}`}
                >
                  <p className={`text-xs font-semibold ${scheme.tagColor}`}>
                    {scheme.tag}
                  </p>
                  <div className="mt-5">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                      {scheme.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-[1.65] ${scheme.descColor}`}
                    >
                      {scheme.description}
                    </p>
                  </div>
                </div>
              </TiltedCard>
            </FadeContent>
          ))}
        </div>
      </section>

      <section
        id="hubungi"
        className="scroll-mt-24 border-t border-border bg-white py-10 sm:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                  Pertanyaan calon mitra
                </h2>
                <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">
                  Informasi ringkas seputar penjadwalan pasokan, penjagaan mutu,
                  kerahasiaan data, dan kunjungan kebun.
                </p>
              </div>

              <FaqAccordion />

              <div className="space-y-3 rounded-2xl border border-dashed border-[#132a1e]/25 bg-[#f7f6f2] p-5 text-xs text-[#4a6157]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#132a1e]" />
                  <span>{COMPANY_PROFILE.regionAddress}</span>
                </p>
                {SEGMENTED_CONTACTS.map((contact) => (
                  <p key={contact.email} className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#132a1e]" />
                    <span>
                      <strong className="text-[#132a1e]">{contact.unit}:</strong>{" "}
                      {contact.email}
                    </span>
                  </p>
                ))}
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#132a1e]" />
                  <span>{COMPANY_PROFILE.contact.officeHours}</span>
                </p>
                <p className="pt-1 text-[11px]">
                  {COMPANY_PROFILE.contact.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mb-4">
                <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">
                  Hubungi tim manajemen
                </h2>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#4a6157]">
                  Lengkapi formulir berikut untuk menjadwalkan diskusi pasokan
                  TBS atau kunjungan operasional.
                </p>
              </div>
              <PartnershipForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
