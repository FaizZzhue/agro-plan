export type LogoPhilosophyItem = {
  id: string;
  side: "left" | "right";
  elementName: string;
  title: string;
  description: string;
  xPct: number;
  yPct: number;
  accentHex: string;
  darkAccentHex: string;
  colorLabel: string;
};

export const LOGO_PHILOSOPHY_ITEMS: readonly LogoPhilosophyItem[] = [
  {
    id: "leaflets",
    side: "left",
    elementName: "Helaian Daun Melengkung",
    title: "Keseimbangan Ekosistem Blok",
    description: "Melambangkan perawatan tanaman yang disiplin dan merata di setiap blok kebun agar produktivitas tetap terjaga stabil di berbagai fase umur tanaman.",
    xPct: 28,
    yPct: 46,
    accentHex: "#1E4D36",
    darkAccentHex: "#8FD694",
    colorLabel: "Hijau Daun",
  },
  {
    id: "stem",
    side: "left",
    elementName: "Pangkal & Pelepah Sawit Hijau Tua",
    title: "Fondasi Agronomis & Keberlanjutan",
    description: "Menggambarkan akar perkebunan kelapa sawit yang kokoh, tata kelola lahan jangka panjang, serta komitmen menjaga kelestarian kanopi produksi dari waktu ke waktu.",
    xPct: 32,
    yPct: 82,
    accentHex: "#132A1E",
    darkAccentHex: "#C5E87D",
    colorLabel: "Hijau Kanopi",
  },
  {
    id: "bars",
    side: "right",
    elementName: "Empat Batang Grafik Menanjak",
    title: "Proyeksi & Pertumbuhan Terukur",
    description: "Menggambarkan peramalan hasil panen berbasis data historis dan evaluasi berkala untuk membantu perencanaan tenaga kerja, armada angkut, serta efisiensi operasional.",
    xPct: 73,
    yPct: 22,
    accentHex: "#C87A19",
    darkAccentHex: "#F5A623",
    colorLabel: "Emas Amber",
  },
  {
    id: "gradient",
    side: "right",
    elementName: "Gradasi Hijau Kanopi ke Emas Amber",
    title: "Kematangan Mutu Tandan Buah Segar",
    description: "Peralihan warna dari hijau daun ke kuning-oranye buah sawit matang melambangkan transformasi perawatan kebun menjadi pasokan TBS bermutu optimal yang bernilai bagi mitra industri.",
    xPct: 77,
    yPct: 38,
    accentHex: "#D98218",
    darkAccentHex: "#FBBF24",
    colorLabel: "Amber Matang",
  },
  {
    id: "network",
    side: "right",
    elementName: "Jaringan Titik & Garis Data",
    title: "Kecerdasan Data Terintegrasi",
    description: "Merepresentasikan keterhubungan catatan produksi, validasi kewajaran data (deteksi anomali), dan penjelasan analitik yang transparan sebagai dasar pengambilan keputusan manajemen.",
    xPct: 63,
    yPct: 55,
    accentHex: "#3D7A47",
    darkAccentHex: "#A8DF8E",
    colorLabel: "Hijau Analitik",
  },
] as const;

export const LOGO_PALETTE_SWATCHES = [
  { name: "Hijau Kanopi", hex: "#132A1E" },
  { name: "Hijau Daun", hex: "#1E4D36" },
  { name: "Emas Amber", hex: "#C87A19" },
] as const;
