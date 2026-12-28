import Image from "next/image";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { CountUp } from "@/components/motion/count-up";
import { FadeContent } from "@/components/motion/fade-content";

export function BlockOverviewSplit() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <FadeContent className="flex flex-col justify-between rounded-3xl bg-white p-7 sm:p-9 lg:col-span-5">
        <div>
          <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Pemantauan spasial dan siklus panen terstruktur</h2>
          <p className="mt-4 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
            Seluruh lahan produksi diorganisasikan dalam 20 blok afdeling berkode anonim (<span className="font-mono font-semibold text-[#132a1e]">AFD1-B01</span>) untuk menjaga privasi koordinat operasional sekaligus memudahkan evaluasi kinerja antarblok.
          </p>
          <p className="mt-3 text-sm leading-[1.65] text-[#4a6157] sm:text-base">
            Setiap blok mencatat luas panen efektif, tren berat janjang rata-rata (BJR), histori curah hujan, dan kelas umur tanaman 7–22 tahun sebagai dasar penjadwalan regu pemanen dan truk.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
          <div><p className="font-mono text-3xl font-semibold text-[#132a1e]"><CountUp to={20} suffix=" Blok" /></p><p className="mt-1 text-xs text-[#4a6157]">Unit produksi terpantau secara spasial.</p></div>
          <div className="border-l border-border pl-4"><p className="font-mono text-3xl font-semibold text-[#132a1e]"><CountUp to={36} suffix=" Bulan" /></p><p className="mt-1 text-xs text-[#4a6157]">Histori produksi terverifikasi per afdeling.</p></div>
        </div>
      </FadeContent>

      <ClipReveal delay={0.08} className="relative min-h-[360px] overflow-hidden rounded-3xl lg:col-span-7">
        <Image src="/images/ops-transport.webp" alt="Truk angkut TBS melintasi jalur utama kebun kelapa sawit" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#0d1f16]/75 via-transparent to-transparent" />
        <div className="absolute top-5 right-5 rounded-full bg-[#c5e87d] px-4 py-2 text-xs font-semibold text-[#132a1e] shadow-md">Kode Blok Anonim · Privasi Lahan Terjaga</div>
        <div className="absolute bottom-5 left-5 max-w-sm rounded-2xl border border-white/15 bg-[#132a1e]/85 p-4 text-white backdrop-blur-md">
          <p className="text-xs font-semibold text-[#c5e87d]">Koordinasi Armada</p>
          <p className="mt-1 text-xs leading-[1.6] text-[#dcebe5]">Ritase truk dan kebutuhan tenaga pemanen dihitung dari estimasi volume bulanan tiap blok untuk menekan penumpukan buah di TPH.</p>
        </div>
      </ClipReveal>
    </div>
  );
}
