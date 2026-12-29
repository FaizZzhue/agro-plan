export type LouverSlatItem = {
  id: string;
  label: string;
  headline: string;
  detail: string;
  tone: "vision" | "mission";
};

export type TopographySiteItem = {
  id: string;
  code: string;
  afdeling: string;
  ageRange: string;
  blocks: number;
  xPct: number;
  yPct: number;
  note: string;
};

export type SplitFlapModelOption = {
  id: "xgboost" | "random-forest";
  name: string;
  role: string;
  r2: string;
  rmse: string;
  mape: string;
  note: string;
};

export type CurtainTrackPanel = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  points: readonly string[];
  bgHex: string;
  textHex: string;
  mutedHex: string;
  accentHex: string;
};

export type ElasticLedgerItem = {
  id: string;
  category: string;
  title: string;
  metric: string;
  detail: string;
  imageSrc: string;
  imageAlt: string;
};

export type HingeContactItem = {
  unit: string;
  email: string;
  scope: string;
  responseWindow: string;
};

export const LOUVER_VISION_SLATS: readonly LouverSlatItem[] = [
  { id: "visi", label: "Visi Korporasi", headline: "Mitra perkebunan kelapa sawit tepercaya melalui pasokan TBS terencana dan berkelanjutan.", detail: "Memadukan disiplin pengawasan lapangan dengan perencanaan internal AgroPlan agar setiap komitmen volume ke PKS mitra dapat diverifikasi.", tone: "vision" },
  { id: "misi-1", label: "Misi · Mutu Panen", headline: "Menjaga keseragaman fraksi matang dan pengutipan brondolan bersih di setiap blok.", detail: "Pengawasan pusingan panen 7–10 hari menekan buah mentah dan mempertahankan rendemen optimal.", tone: "mission" },
  { id: "misi-2", label: "Misi · Ketepatan Angkut", headline: "Menyelaraskan jadwal armada truk guna menuntaskan evakuasi buah kurang dari 24 jam.", detail: "Mengurangi risiko restan di TPH dan menahan laju kenaikan Asam Lemak Bebas (ALB/FFA).", tone: "mission" },
  { id: "misi-3", label: "Misi · Disiplin Data", headline: "Menyaring anomali pencatatan dengan validasi pengawas sebelum analitik dijalankan.", detail: "Setiap lonjakan angka ditandai otomatis oleh Isolation Forest dan ditinjau manusia tanpa penghapusan sepihak.", tone: "mission" },
  { id: "misi-4", label: "Misi · Kemitraan Adil", headline: "Membangun komunikasi satu pintu dan keterbukaan proyeksi bersama PKS dan petani mitra.", detail: "Mendukung stabilitas pasokan jangka panjang melalui jadwal kirim yang realistis.", tone: "mission" },
  { id: "misi-5", label: "Misi · Kelestarian Lahan", headline: "Menerapkan kebijakan tanpa bakar, tata air lahan, dan efisiensi pemupukan lintas afdeling.", detail: "Menjaga daya dukung tanah serta produktivitas kanopi lintas fase umur tanaman.", tone: "mission" },
];

export const TOPOGRAPHY_SITES: readonly TopographySiteItem[] = [
  { id: "afd-1", code: "AFD1", afdeling: "Afdeling 1 · Sektor Utara", ageRange: "10–14 thn", blocks: 5, xPct: 26, yPct: 30, note: "Klaster blok prima dengan akses langsung ke jalur utama evakuasi TBS." },
  { id: "afd-2", code: "AFD2", afdeling: "Afdeling 2 · Sektor Tengah", ageRange: "11–16 thn", blocks: 5, xPct: 54, yPct: 44, note: "Fokus pengawasan kestabilan BJR dan sinkronisasi ritase truk harian." },
  { id: "afd-3", code: "AFD3", afdeling: "Afdeling 3 · Sektor Timur", ageRange: "7–12 thn", blocks: 5, xPct: 74, yPct: 28, note: "Kombinasi blok produktif muda dan prima dengan pemantauan pemupukan rutin." },
  { id: "afd-4", code: "AFD4", afdeling: "Afdeling 4 · Sektor Selatan", ageRange: "15–22 thn", blocks: 5, xPct: 42, yPct: 72, note: "Evaluasi produktivitas ton/ha berkala untuk penjadwalan transisi replanting." },
];

export const PERFORATED_AFD1_SLIP = {
  blockCode: "AFD1-B01",
  period: "Januari 2026",
  predictedTon: "76,57",
  rangeTon: "70,85–82,29",
  baseValueTon: "88,84",
  factors: [
    { label: "Pola Musiman (Januari)", value: "Bulan 1", impact: "-8,44 ton", positive: false },
    { label: "Umur Tanaman", value: "11 tahun", impact: "+5,00 ton", positive: true },
    { label: "Luas Panen Efektif", value: "42,5 ha", impact: "-2,71 ton", positive: false },
  ],
  extraVariablesNote: "Tiga faktor di atas adalah kontributor terbesar; selisih menuju prediksi akhir turut dipengaruhi variabel historis dan iklim tambahan di dalam model.",
} as const;

export const SPLIT_FLAP_MODELS: readonly SplitFlapModelOption[] = [
  { id: "xgboost", name: "XGBoost", role: "Model Baseline Aktif", r2: "0,9621", rmse: "4,466", mape: "3,808%", note: "Memiliki galat RMSE dan MAPE lebih rendah pada evaluasi batas bulan kronologis penuh." },
  { id: "random-forest", name: "Random Forest", role: "Model Pembanding", r2: "0,9445", rmse: "5,404", mape: "4,493%", note: "Berfungsi sebagai tolok ukur kestabilan performa pada set data uji yang sama." },
];

export const INSPECTION_LENS_COMPARISON = {
  beforeLabel: "Pencatatan Konvensional",
  afterLabel: "Operasional Terencana (AgroPlan)",
  beforeImage: "/images/about-estate.webp",
  afterImage: "/images/hero-plantation.webp",
  beforePoints: ["Rekap tonase terpisah antar-afdeling dan lambat dikonsolidasikan", "Salah ketik desimal baru disadari setelah penutupan bulan", "Alokasi pemanen dan armada diperkirakan secara kasar"],
  afterPoints: ["Basis data terpusat 20 blok anonim dengan impor CSV tervalidasi", "Deteksi anomali Isolation Forest menandai angka ekstrem untuk ditinjau", "Proyeksi bulanan SHAP tersambung langsung ke kalkulasi HK dan truk"],
} as const;

export const STICKY_CURTAIN_TRACKS: readonly CurtainTrackPanel[] = [
  { id: "plasma", tag: "Kemitraan Terstruktur", title: "Plasma Terstruktur", summary: "Pendampingan teknis agronomi terpadu bagi kebun plasma dengan jadwal pemupukan, panen, dan penyerapan TBS yang selaras.", points: ["Penerapan standar Best Management Practices (BMP) secara bertahap", "Sinkronisasi jadwal kirim agar buah tiba segar di PKS", "Pencatatan produksi per blok untuk evaluasi produktivitas berkala"], bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8", accentHex: "#C6EE74" },
  { id: "swadaya", tag: "Koperasi & Pekebun", title: "Swadaya & Koperasi Mitra", summary: "Penguatan pencatatan asal buah berbasis kode blok anonim serta edukasi sortasi fraksi matang bagi kelompok pekebun swadaya.", points: ["Registrasi kode blok untuk mendukung ketertelusuran pasokan", "Pendampingan kebersihan brondolan dan disiplin waktu angkut", "Transparansi umpan balik mutu hasil pemeriksaan sortasi"], bgHex: "#1E4D36", textHex: "#FFFFFF", mutedHex: "#CDE3DA", accentHex: "#D7EE9E" },
  { id: "replanting", tag: "Keberlanjutan Jangka Panjang", title: "Transisi Replanting Bertahap", summary: "Pemantauan tren produktivitas ton/ha pada blok berumur 20–22 tahun guna merencanakan peremajaan tanpa mengguncang pasokan.", points: ["Pemetaan klaster blok tua secara terukur sebelum peremajaan", "Penerapan kebijakan tanpa bakar saat pembukaan lahan ulang", "Penyeimbangan volume panen dari blok prima selama masa transisi"], bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157", accentHex: "#C87A19" },
];

export const ELASTIC_LEDGER_COMMITMENTS: readonly ElasticLedgerItem[] = [
  { id: "jadwal", category: "Kepastian Pasokan", title: "Komitmen Proyeksi Volume Bulanan", metric: "20 Blok Terukur", detail: "Setiap awal bulan, manajemen menyusun proyeksi tonase per blok beserta rentang estimasi agar pabrik mitra dapat merencanakan jam olah lebih tenang.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Hamparan blok kelapa sawit produktif" },
  { id: "fraksi", category: "Standar Buah", title: "Disiplin Fraksi Matang & Brondolan Bersih", metric: "Rotasi 7–10 Hari", detail: "Sortasi lapangan di TPH memastikan buah mentah ditekan dan brondolan terkutip bersih dari pasir maupun sampah sebelum dimuat ke truk.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar tersortir di TPH" },
  { id: "evakuasi", category: "Kesegaran TBS", title: "Target Evakuasi Kurang dari 24 Jam", metric: "Kendali ALB/FFA", detail: "Kapasitas armada angkut diselaraskan terhadap estimasi tonase harian guna menghindari penumpukan restan yang memicu kenaikan ALB.", imageSrc: "/images/ops-transport.webp", imageAlt: "Jalur pengangkutan armada kebun menuju PKS" },
  { id: "audit", category: "Transparansi Data", title: "Rekam Produksi Teraudit & Dapat Diklarifikasi", metric: "4 Divisi RBAC", detail: "Pemisahan wewenang antara pencatat, supervisor, dan manajemen memastikan setiap koreksi angka memiliki catatan audit yang jelas.", imageSrc: "/images/about-estate.webp", imageAlt: "Jalur inspeksi dan pengawasan blok kebun" },
];

export const HINGE_DIVISION_CONTACTS: readonly HingeContactItem[] = [
  { unit: "Kemitraan & Pasokan PKS", email: "kemitraan@bumisawitmandiri.example", scope: "Penjadwalan pasokan TBS, kapasitas olah, dan kunjungan kebun.", responseWindow: "Hari kerja · 08.00–17.00 WIB" },
  { unit: "Keberlanjutan & Petani Mitra", email: "keberlanjutan@bumisawitmandiri.example", scope: "Pendampingan Plasma/Swadaya, ketertelusuran blok, dan riset agronomi.", responseWindow: "Hari kerja · 08.00–17.00 WIB" },
  { unit: "Pengaduan & Klarifikasi", email: "pengaduan@bumisawitmandiri.example", scope: "Laporan kendala lapangan, lingkungan, dan klarifikasi tata kelola.", responseWindow: "Tercatat & ditindaklanjuti berjenjang" },
];
