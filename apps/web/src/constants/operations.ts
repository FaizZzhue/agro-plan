import { CALIBRATED_DATA_FOOTNOTE } from "@/constants/company";
import type { CarouselStageItem, ModelMetricRow, ShapDatum, TbsQualityItem, ValueChainStage } from "@/types/public";

export const HERO_SUPPLY_SAMPLE = {
  blockCode: "AFD1-B01",
  period: "Januari 2026",
  predictedTon: "76,57",
  lowerTon: "70,85",
  upperTon: "82,29",
  baseValueTon: "88,84",
  intervalLabel: "Rentang estimasi 80% (±1,28 × RMSE)",
  dataLabel: CALIBRATED_DATA_FOOTNOTE,
} as const;

export const SHAP_OPERATIONAL_SAMPLE: readonly ShapDatum[] = [
  { feature: "Pola Musiman (Januari)", value: "Januari", shapTon: -8.44 },
  { feature: "Umur Tanaman Sawit", value: "11 tahun", shapTon: 5.0 },
  { feature: "Luas Panen Efektif", value: "42,5 ha", shapTon: -2.71 },
  { feature: "Dosis Pemupukan", value: "4.250 kg", shapTon: -2.43 },
  { feature: "Produksi Bulan Lalu", value: "89,5 ton", shapTon: -2.41 },
];

export const MODEL_EVALUATION_SAMPLE: readonly ModelMetricRow[] = [
  { algorithm: "XGBoost", role: "Model Operasional Utama", mae: 3.568, rmse: 4.466, mape: 3.808, r2: 0.9621 },
  { algorithm: "Random Forest", role: "Model Pembanding", mae: 4.256, rmse: 5.404, mape: 4.493, r2: 0.9445 },
];

export const VALUE_CHAIN_STAGES: readonly ValueChainStage[] = [
  { id: "agronomi", title: "Pemeliharaan & Agronomi", summary: "Pengelolaan blok tanaman berbasis kelompok umur (7–22 tahun), pemantauan histori curah hujan, pengendalian gulma dan hama terpadu, serta penjadwalan pemupukan sesuai kebutuhan afdeling.", monitoredParams: "Curah hujan bulanan, dosis pemupukan, umur tanaman, kondisi tata air", division: "Pengawasan Lapangan & Agronomi", output: "Peta kesiapan blok & jadwal pemeliharaan afdeling" },
  { id: "taksasi", title: "Taksasi & Proyeksi AgroPlan", summary: "Penyusunan estimasi produksi TBS bulanan per blok melalui sistem internal AgroPlan menggunakan histori 36 bulan, rentang ketidakpastian 80%, dan penjelasan faktor SHAP.", monitoredParams: "Histori produksi lag 1–3 bulan, musiman, umur sawit, luas panen efektif", division: "Manajemen & Administrator Analitik", output: "Proyeksi tonase per blok & estimasi kebutuhan pemanen/armada" },
  { id: "panen", title: "Panen & Seleksi Buah", summary: "Pelaksanaan rotasi panen terjadwal dengan pemeriksaan fraksi matang panen, pengutipan brondolan bersih di piringan, dan penataan tandan di Tempat Pengumpulan Hasil (TPH).", monitoredParams: "Fraksi kematangan tandan, kebersihan brondolan, berat janjang rata-rata (BJR)", division: "Pengawasan Lapangan (Supervisor)", output: "TBS terpilah siap muat di TPH sesuai standar fraksi matang" },
  { id: "verifikasi", title: "Verifikasi Timbang & Data", summary: "Pencatatan realisasi produksi per blok yang melewati validasi skema dan penyaringan anomali otomatis Isolation Forest untuk ditinjau manusia sebelum masuk laporan resmi.", monitoredParams: "Kewajaran ton/ha, lonjakan volume antarbulan, kelengkapan dokumen blok", division: "Administrasi & Supervisor Lapangan", output: "Rekap produksi bersih teraudit tanpa penghapusan data mentah" },
  { id: "pengiriman", title: "Pengiriman PKS Mitra", summary: "Penyelarasan ritase armada angkut dengan jadwal panen untuk meminimalkan waktu tunggu buah di TPH, menekan kenaikan kadar asam lemak bebas (ALB/FFA), dan menjaga kontinuitas olah pabrik.", monitoredParams: "Ketepatan waktu angkut, rasio muatan truk, catatan kedatangan PKS", division: "Koordinasi Armada & Manajemen", output: "Pasokan TBS segar terjadwal ke gerbang PKS mitra" },
];

export const TBS_QUALITY_STANDARDS: readonly TbsQualityItem[] = [
  { parameter: "Kriteria Kematangan & Brondolan Bersih", target: "Fraksi matang panen dengan pengutipan brondolan tuntas di piringan dan TPH.", purpose: "Memaksimalkan potensi rendemen minyak dan menjaga keseragaman mutu kiriman." },
  { parameter: "Disiplin Waktu Angkut (Pengendalian ALB / FFA)", target: "Pengangkutan terjadwal selaras ritme panen harian untuk menekan buah tertahan.", purpose: "Menahan laju kenaikan kadar asam lemak bebas (ALB/FFA) pasca-panen sebelum diolah PKS." },
  { parameter: "Pemantauan Berat Janjang Rata-Rata (BJR)", target: "Pencatatan tren BJR per blok dan pembandingan antarperiode panen.", purpose: "Mendeteksi perubahan karakteristik tandan untuk evaluasi agronomi dan perencanaan angkut." },
  { parameter: "Pengelompokan Performa Umur Tanaman (7–22 Tahun)", target: "Segmentasi analisis ton/ha berdasarkan kelas umur tanaman sawit tiap afdeling.", purpose: "Membedakan blok fase produktif prima dari blok yang memerlukan perhatian khusus atau persiapan peremajaan." },
  { parameter: "Audit Kewajaran Input Data Produksi", target: "Validasi skema CSV dan pemeriksaan anomali Isolation Forest sebelum kompilasi.", purpose: "Mencegah kesalahan angka desimal atau pencilan merusak perencanaan pasokan bulanan." },
];

export const QUALITY_NEXT_STAGES: readonly CarouselStageItem[] = [
  { id: "anomaly-guard", status: "Aktif di AgroPlan", title: "Validasi Kewajaran Data", summary: "Aturan agronomi dan Isolation Forest menyaring catatan produksi mencurigakan sebelum disetujui supervisor lapangan, tanpa menghapus catatan asli.", metricLabel: "Status Modul", metricValue: "Berjalan & Teraudit" },
  { id: "weighbridge", status: "Tahap Berikutnya", title: "Integrasi Jembatan Timbang Digital", summary: "Pencatatan tiket timbang dua tahap (bruto, tara, refaksi, netto, dan BJR) untuk memperketat verifikasi tonase pengiriman ke PKS.", metricLabel: "Fokus Pengembangan", metricValue: "Verifikasi Tonase Harian" },
  { id: "worklogs", status: "Tahap Berikutnya", title: "Log Waktu Kerja Pemanen", summary: "Dokumentasi kehadiran, jam kerja efektif, dan produktivitas harian pemanen guna menyempurnakan kalibrasi kapasitas lapangan.", metricLabel: "Fokus Pengembangan", metricValue: "Kalibrasi Kapasitas Panen" },
  { id: "restan", status: "Tahap Berikutnya", title: "Pemantauan Restan TPH", summary: "Pelacakan TBS tertahan di TPH dan durasi bongkar di PKS agar potensi susut mutu pasca-panen semakin terkendali.", metricLabel: "Fokus Pengembangan", metricValue: "Pengendalian Mutu Pasca-Panen" },
];
