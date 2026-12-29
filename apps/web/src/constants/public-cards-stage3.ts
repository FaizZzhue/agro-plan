export type CascadeModelCard = {
  id: string;
  tag: string;
  title: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetrics: readonly { label: string; value: string }[];
  summary: string;
  roleNote: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export type BridgeRoadmapItem = {
  id: string;
  shortLabel: string;
  statusLabel: string;
  title: string;
  summary: string;
  keyOutputs: readonly string[];
  metricLabel: string;
  metricValue: string;
  accentHex: string;
};

export type ArchedQualityCategory = "Semua" | "Di Kebun" | "Pengiriman" | "Verifikasi";

export type ArchedQualityTile = {
  id: string;
  category: Exclude<ArchedQualityCategory, "Semua">;
  title: string;
  shortSpec: string;
  technicalStandard: string;
  qualityImpact: string;
  operationalNote: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export const CASCADE_MODEL_CARDS: readonly CascadeModelCard[] = [
  {
    id: "xgboost",
    tag: "Model Utama",
    title: "XGBoost (Baseline)",
    primaryMetricLabel: "Akurasi Varian (R²)",
    primaryMetricValue: "0,9621",
    secondaryMetrics: [{ label: "RMSE", value: "4,466 ton" }, { label: "MAPE", value: "3,808%" }, { label: "MAE", value: "3,254 ton" }],
    summary: "Dipilih sebagai model aktif karena menghasilkan galat prediksi lebih rendah pada evaluasi pembagian bulan kronologis penuh.",
    roleNote: "Menjadi acuan proyeksi tonase bulanan blok dan rentang estimasi 80%.",
    bgHex: "#132A1E",
    textHex: "#FFFFFF",
    mutedHex: "#B8D4C8",
  },
  {
    id: "random-forest",
    tag: "Model Pembanding",
    title: "Random Forest",
    primaryMetricLabel: "Akurasi Varian (R²)",
    primaryMetricValue: "0,9445",
    secondaryMetrics: [{ label: "RMSE", value: "5,404 ton" }, { label: "MAPE", value: "4,493%" }, { label: "MAE", value: "4,082 ton" }],
    summary: "Dilatih paralel pada data historis yang sama sebagai tolok ukur kestabilan performa lintas musim dan kondisi blok.",
    roleNote: "Memastikan pemilihan model selalu didasarkan pada bukti uji kuantitatif.",
    bgHex: "#1E4D36",
    textHex: "#FFFFFF",
    mutedHex: "#CDE3DA",
  },
  {
    id: "shap",
    tag: "Explainable AI",
    title: "SHAP Explainability",
    primaryMetricLabel: "Contoh Blok AFD1-B01",
    primaryMetricValue: "76,57 ton",
    secondaryMetrics: [{ label: "Pola Musiman Jan", value: "-8,44 ton" }, { label: "Umur 11 thn", value: "+5,00 ton" }, { label: "Luas 42,5 ha", value: "-2,71 ton" }],
    summary: "Menguraikan kontribusi tiap variabel ke Bahasa Indonesia non-teknis agar manajemen memahami alasan naik-turunnya proyeksi.",
    roleNote: "Nilai dasar 88,84 ton dengan rentang estimasi 80%: 70,85–82,29 ton.",
    bgHex: "#D7EE9E",
    textHex: "#132A1E",
    mutedHex: "#244735",
  },
  {
    id: "isolation-forest",
    tag: "Audit Data",
    title: "Isolation Forest",
    primaryMetricLabel: "Mode Pemeriksaan",
    primaryMetricValue: "Tinjauan Manusia",
    secondaryMetrics: [{ label: "Aturan Dasar", value: "Ton/Ha Ekstrem" }, { label: "Status Flag", value: "OPEN → Audit" }, { label: "Hapus Otomatis", value: "Tidak Ada" }],
    summary: "Menandai lonjakan angka atau salah desimal sejak data diinput agar catatan bermasalah diverifikasi pengawas sebelum pelatihan.",
    roleNote: "Menjaga integritas riwayat produksi 36 bulan secara transparan.",
    bgHex: "#F7F6F2",
    textHex: "#132A1E",
    mutedHex: "#4A6157",
  },
];

export const BRIDGE_ROADMAP_ITEMS: readonly BridgeRoadmapItem[] = [
  {
    id: "timbang",
    shortLabel: "Jembatan Timbang Digital",
    statusLabel: "Rencana Pengembangan",
    title: "Integrasi Jembatan Timbang & SPB Dua Tahap",
    summary: "Pencatatan Bruto, Tara, refaksi sortasi, serta deteksi otomatis deviasi tara truk dan selisih taksasi TPH sebelum rekonsiliasi bulanan.",
    keyOutputs: ["Kalkulasi Netto & BJR otomatis di server", "Peringatan selisih taksasi TPH > 5%", "Rekonsiliasi atomik tiket valid ke produksi bulanan"],
    metricLabel: "Fokus Validasi",
    metricValue: "Bruto · Tara · BJR",
    accentHex: "#C6EE74",
  },
  {
    id: "worklog",
    shortLabel: "Log Waktu Kerja Pemanen",
    statusLabel: "Rencana Pengembangan",
    title: "Pencatatan Jam Kerja Efektif & Produktivitas HK",
    summary: "Input cepat absensi tim pemanen per blok, perhitungan jam kerja efektif, hasil panen kg/jam, lebih basis, serta kalibrasi otomatis parameter armada.",
    keyOutputs: ["Multi-baris input tim pemanen per tanggal", "Produktivitas aktual kg/jam vs basis harian", "Umpan balik rata-rata 30 hari ke kalkulator HK"],
    metricLabel: "Indikator Utama",
    metricValue: "Kg/Jam & Lebih Basis",
    accentHex: "#D7EE9E",
  },
  {
    id: "restan",
    shortLabel: "Pemantauan Restan TPH",
    statusLabel: "Rencana Pengembangan",
    title: "Kendali Restan >24 Jam & Antrean Truk PKS",
    summary: "Pemantauan langsung buah menginap di TPH melebihi 24 jam dan durasi tunggu bongkar truk di pabrik untuk menjaga kesegaran TBS.",
    keyOutputs: ["Daftar prioritas evakuasi restan > 24 jam", "Pantauan rata-rata durasi antre bongkar PKS", "Sinkronisasi ritase harian antar-afdeling"],
    metricLabel: "Target Mutu",
    metricValue: "Evakuasi < 24 Jam",
    accentHex: "#C87A19",
  },
];

export const ARCHED_QUALITY_CATEGORIES: readonly ArchedQualityCategory[] = ["Semua", "Di Kebun", "Pengiriman", "Verifikasi"];

export const ARCHED_QUALITY_TILES: readonly ArchedQualityTile[] = [
  { id: "kematangan", category: "Di Kebun", title: "Kematangan Tandan", shortSpec: "Fraksi matang seragam", technicalStandard: "Panen difokuskan pada fraksi matang dengan indikator brondolan alami di piringan dan larangan memanen buah mentah.", qualityImpact: "Menjaga potensi ekstraksi minyak optimal dan menekan penolakan di stasiun sortasi pabrik.", operationalNote: "Diawasi langsung oleh mandor panen dan supervisor pada pusingan 7–10 hari.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar matang seragam di TPH", objectPosition: "center 45%", bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8" },
  { id: "alb-ffa", category: "Pengiriman", title: "Disiplin ALB / FFA", shortSpec: "Angkut < 24 jam", technicalStandard: "Evakuasi TBS dari TPH ke PKS dijadwalkan tuntas dalam 24 jam sejak panen guna menekan kenaikan Asam Lemak Bebas.", qualityImpact: "Mencegah penurunan kualitas minyak sawit mentah akibat buah memar atau menginap terlalu lama.", operationalNote: "Kapasitas ritase armada diselaraskan setiap awal bulan memakai estimasi tonase AgroPlan.", imageSrc: "/images/ops-transport.webp", imageAlt: "Pengangkutan TBS tepat waktu menuju PKS", objectPosition: "center 55%", bgHex: "#C6EE74", textHex: "#132A1E", mutedHex: "#244735" },
  { id: "bjr", category: "Di Kebun", title: "Berat Janjang Rata-Rata (BJR)", shortSpec: "Tren per kelompok umur", technicalStandard: "Pencatatan jumlah janjang terhadap tonase aktual per blok untuk memantau perubahan bobot rata-rata tandan.", qualityImpact: "Menjadi indikator dini kesehatan pemupukan, kecukupan air, dan transisi umur tanaman.", operationalNote: "Dibandingkan antarklaster umur blok 7–22 tahun setiap penutupan bulan.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Kanopi blok kelapa sawit produktif", objectPosition: "center 50%", bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157" },
  { id: "brondolan", category: "Di Kebun", title: "Brondolan Bersih", shortSpec: "Bebas pasir & sampah", technicalStandard: "Pengutipan brondolan tuntas di piringan dan TPH dalam karung bersih tanpa tercampur tanah, batu, atau tangkai.", qualityImpact: "Menyelamatkan bagian buah berkadar minyak tinggi sekaligus menghindari potongan mutu di PKS.", operationalNote: "Diperiksa sebelum pemuatan ke truk di tiap titik pengumpulan hasil.", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Area piringan dan barisan kebun sawit bersih", objectPosition: "center 40%", bgHex: "#C87A19", textHex: "#FFFFFF", mutedHex: "#FCE8CE" },
  { id: "sortasi", category: "Pengiriman", title: "Sortasi & Refaksi", shortSpec: "Tangkai pendek & rapi", technicalStandard: "Pemotongan tangkai tandan rata sesuai standar serta pemisahan tandan busuk atau kosong sebelum naik armada.", qualityImpact: "Menjaga persentase potongan refaksi tetap terkendali dan memperkuat kepercayaan PKS mitra.", operationalNote: "Hasil evaluasi sortasi pabrik dicatat sebagai bahan perbaikan blok asal.", imageSrc: "/images/about-estate.webp", imageAlt: "Area inspeksi dan jalur pengawasan blok kebun", objectPosition: "center 50%", bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8" },
  { id: "audit-input", category: "Verifikasi", title: "Audit Anomali Input", shortSpec: "Isolation Forest + Review", technicalStandard: "Setiap entri tonase bulanan maupun unggahan CSV dipindai otomatis terhadap pola historis blok dan batas kewajaran ton/ha.", qualityImpact: "Menyaring kesalahan ketik atau desimal sebelum merusak akurasi proyeksi panen bulan berikutnya.", operationalNote: "Pengawas meninjau setiap peringatan dengan catatan audit tanpa penghapusan sepihak.", imageSrc: "/images/partnership-banner.webp", imageAlt: "Tata kelola kebun sawit teraudit", objectPosition: "center 50%", bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157" },
];
