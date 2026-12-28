import type { DivisionItem, MilestoneItem } from "@/types/public";

export const GOVERNANCE_DIVISIONS: readonly DivisionItem[] = [
  { division: "Manajemen & Pengelola Kebun", scope: "Perencanaan strategis & komitmen pasokan", description: "Menetapkan target pasokan bulanan, meninjau proyeksi lintas afdeling, mengevaluasi produktivitas antarblok, serta memastikan keselarasan kapasitas panen dan pengiriman ke PKS mitra." },
  { division: "Pengawasan Lapangan (Supervisor)", scope: "Kontrol mutu panen & verifikasi anomali", description: "Mengawasi pelaksanaan rotasi panen per blok, memeriksa kriteria kematangan buah dan brondolan, meninjau catatan anomali, serta mengoordinasikan regu pemanen dan armada." },
  { division: "Administrasi & Pencatatan", scope: "Rekapitulasi produksi & dokumentasi blok", description: "Mengelola pencatatan hasil panen bulanan per blok melalui formulir terstandar maupun unggah CSV dengan pemeriksaan kewajaran otomatis dan arsip terstruktur." },
  { division: "Administrator Sistem & Analitik", scope: "Keamanan akses, master blok & pemodelan", description: "Memelihara struktur 20 blok anonim, menegakkan otorisasi peran di sisi server, memantau log audit aktivitas, serta mengelola siklus evaluasi model AgroPlan." },
];

export const DIGITAL_MILESTONES: readonly MilestoneItem[] = [
  { stage: "Fondasi Data Blok", title: "Standarisasi Pencatatan 20 Blok Afdeling", detail: "Menyatukan rekap produksi bulanan dalam format terstruktur dan kode blok anonim sehingga histori 36 bulan mudah ditelusuri lintas divisi." },
  { stage: "Pengendalian Mutu", title: "Penerapan Validasi Anomali & Jejak Audit", detail: "Mengintegrasikan aturan kewajaran agronomi dan Isolation Forest pada sistem internal AgroPlan untuk menyaring kesalahan pencatatan sebelum kompilasi." },
  { stage: "Perencanaan Terintegrasi", title: "Proyeksi Produksi Terjelaskan (SHAP) & Kesiapan Armada", detail: "Menghubungkan proyeksi tonase tingkat blok dengan estimasi kebutuhan pemanen dan ritase truk agar pengiriman ke PKS mitra tepat waktu." },
];
