import type { ComparisonMode, DualTrackColumn, EthicsRow, SustainabilityPractice, ZigZagPillar } from "@/types/public";

export const DUAL_TRACK_PARTNERSHIP: { plasma: DualTrackColumn; swadaya: DualTrackColumn } = {
  plasma: {
    title: "Kemitraan Plasma Terstruktur",
    subtitle: "Pengelolaan terpadu bersama koperasi kebun binaan",
    points: [
      "Sinkronisasi jadwal rotasi panen, pemupukan, dan standar Best Management Practices (BMP) lintas blok.",
      "Pencatatan kode blok terstandar untuk ketertelusuran asal buah dan evaluasi produktivitas per afdeling.",
      "Koordinasi jadwal armada angkut langsung ke PKS mitra guna menjaga kesegaran buah.",
      "Perencanaan bertahap untuk transisi peremajaan tanaman (replanting) pada blok berumur lanjut.",
    ],
  },
  swadaya: {
    title: "Kemitraan Swadaya & Koperasi",
    subtitle: "Kolaborasi pemasok mandiri dengan standar mutu terukur",
    points: [
      "Penerapan pedoman sortasi kematangan buah, kebersihan brondolan, dan jadwal pengiriman terkoordinasi.",
      "Pendampingan pencatatan produksi bulanan melalui templat CSV sederhana untuk transparansi volume.",
      "Registrasi kode blok/kelompok pemasok untuk mendukung ketertelusuran rantai pasok.",
      "Forum evaluasi berkala terkait tren BJR, pola musiman, dan efisiensi pemeliharaan kebun.",
    ],
  },
};

export const SUSTAINABILITY_PRACTICES: readonly SustainabilityPractice[] = [
  { id: "zero-burning", title: "Kebijakan Tanpa Bakar (Zero-Burning)", summary: "Pembukaan ulang, pembersihan lahan, maupun pengelolaan pelepah dan residu tanaman dilakukan secara mekanis serta organik tanpa pembakaran terbuka.", practices: ["Penyusunan pelepah sawit di gawangan mati untuk menjaga kelembapan tanah dan menambah bahan organik.", "Pemantauan rutin kondisi kebun pada musim kemarau sebagai bagian dari pencegahan risiko kebakaran lahan."] },
  { id: "ipm", title: "Pengendalian Hama Terpadu (IPM)", summary: "Mengutamakan keseimbangan ekosistem kebun melalui pemantauan ambang ekonomi hama dan pemanfaatan musuh alami sebelum intervensi selektif.", practices: ["Penanaman tanaman bermanfaat (beneficial plants) di pinggir blok untuk mendukung predator alami hama daun.", "Pencatatan insiden hama tingkat blok agar penanganan berlangsung terukur dan tidak berlebihan."] },
  { id: "water-fertilizer", title: "Tata Air & Efisiensi Pemupukan", summary: "Pengaturan parit drainase serta penyesuaian jadwal pemupukan mengikuti data curah hujan bulanan agar nutrisi terserap optimal dan tidak tercuci.", practices: ["Evaluasi histori curah hujan 1–2 bulan terhadap respon produksi sebagai bahan pertimbangan agronomis.", "Pemeliharaan jalur air dan konservasi area sempadan guna menjaga stabilitas kelembapan blok."] },
  { id: "post-harvest", title: "Penekanan Susut Pasca-Panen", summary: "Menyelaraskan proyeksi panen AgroPlan dengan jumlah regu pemanen dan ritase armada agar TBS segera terangkut dari TPH menuju pabrik mitra.", practices: ["Pengutipan brondolan secara disiplin untuk mengurangi kehilangan potensi minyak di lapangan.", "Pemantauan keterlambatan angkut guna menjaga kesegaran buah dan kestabilan mutu pasokan."] },
];

export const SUSTAINABILITY_ZIGZAG: readonly ZigZagPillar[] = [
  { category: "Agronomi Terukur", title: "Konservasi Tanah, Tata Air & Tanpa Bakar", description: "Penyusunan pelepah sawit di gawangan mati, pengelolaan parit drainase, dan larangan pembakaran terbuka menjaga kelembapan tanah serta kesuburan blok jangka panjang.", image: "/images/about-estate.webp", alt: "Barisan perkebunan kelapa sawit terkelola dengan jalur inspeksi blok", maskClass: "rounded-t-[7rem] rounded-b-3xl", reverse: false },
  { category: "Ketepatan Logistik", title: "Penekanan Susut Pasca-Panen", description: "Penyelarasan kapasitas pemanen dan jadwal truk angkut dengan proyeksi panen bulanan membantu menekan risiko TBS tertahan terlalu lama di lapangan serta menjaga mutu bahan baku pangan.", image: "/images/ops-transport.webp", alt: "Truk pengangkut tandan buah segar melintasi jalan kebun menuju pabrik mitra", maskClass: "rounded-3xl lg:[clip-path:polygon(0_0,100%_0,93%_100%,0_100%)]", reverse: true },
];

export const ETHICS_ROWS: readonly EthicsRow[] = [
  { title: "Ketertelusuran Kode Blok Anonim", body: "Setiap catatan produksi terhubung ke kode afdeling dan blok terstandar agar sumber TBS mudah ditelusuri sekaligus melindungi privasi informasi komersial lahan." },
  { title: "Pendukung Keputusan Manusia", body: "Sistem internal AgroPlan membantu pengawasan dan perencanaan manajemen, sedangkan keputusan akhir di kebun tetap berada pada tim agronomis dan pengelola." },
  { title: "Bukan Klaim Kausalitas Mutlak", body: "Nilai SHAP mencerminkan kontribusi statistik variabel terhadap angka proyeksi model, bukan klaim hubungan sebab-akibat agronomis mutlak." },
];

export const COMPARISON_MODES: Record<"manual" | "planned", ComparisonMode> = {
  manual: {
    label: "Pendekatan Manual",
    headline: "Perkiraan terpisah dan penyesuaian mendadak di lapangan",
    points: [
      "Taksiran panen bulanan bergantung pada rata-rata kasar tanpa rentang ketidakpastian per blok.",
      "Kesalahan pencatatan angka baru terdeteksi setelah laporan bulanan terkompilasi.",
      "Penambahan armada angkut dan tenaga pemanen dilakukan secara reaktif saat panen melonjak.",
    ],
  },
  planned: {
    label: "Terencana Berbasis Data",
    headline: "Proyeksi terukur, validasi awal, dan logistik selaras panen",
    points: [
      "Proyeksi produksi per blok disertai rentang estimasi 80% dan rincian faktor SHAP non-teknis.",
      "Catatan mencurigakan langsung ditandai oleh Isolation Forest untuk ditinjau supervisor sebelum rekap resmi.",
      "Kebutuhan pemanen dan jadwal truk disiapkan lebih awal untuk menekan risiko TBS tertahan di TPH.",
    ],
  },
};
