export type ArcPrincipleItem = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  practice: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
};

export type EmeraldDivisionItem = {
  id: string;
  roleTitle: string;
  cadence: string;
  scope: string;
  boundaries: string;
  accentHex: string;
  responsibilities: readonly string[];
};

export type CreamMilestoneItem = {
  id: string;
  phase: string;
  title: string;
  summary: string;
  evidence: string;
};

export type BlockClusterCard = {
  id: string;
  clusterCode: string;
  ageRange: string;
  blockCount: string;
  title: string;
  harvestCycle: string;
  focus: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
  accentHex: string;
};

export type OrbitalFactorItem = {
  id: string;
  shortLabel: string;
  title: string;
  category: string;
  metric: string;
  description: string;
  accentHex: string;
};

export const ARC_PRINCIPLES: readonly ArcPrincipleItem[] = [
  { id: "disiplin", tag: "Standar Kebun", title: "Disiplin Rotasi Panen", summary: "Menjaga pusingan panen 7–10 hari lintas afdeling agar kematangan tandan konsisten dan buah lewat matang dapat ditekan.", practice: "Pengawasan piringan dan pencatatan janjang harian di setiap blok aktif.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar kelapa sawit hasil panen teratur", objectPosition: "center 50%" },
  { id: "transparansi", tag: "Integritas Data", title: "Keterbukaan Berbasis Data", summary: "Setiap proyeksi volume pasokan ke pabrik mitra disertai alasan agronomi yang mudah diaudit tanpa klaim berlebihan.", practice: "Evaluasi model kronologis dan penjelasan faktor SHAP non-teknis.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Pemandangan blok kelapa sawit dari udara", objectPosition: "center 40%" },
  { id: "verifikasi", tag: "Kendali Mutu", title: "Verifikasi Manusia", summary: "Otomasi deteksi anomali berfungsi membantu pengawas meninjau lonjakan catatan, bukan menghapus data secara sepihak.", practice: "Alur tinjauan berjenjang antara pencatat lapangan dan supervisor.", imageSrc: "/images/about-estate.webp", imageAlt: "Jalur inspeksi kebun kelapa sawit", objectPosition: "center 55%" },
  { id: "kelestarian", tag: "Lingkungan", title: "Tata Kelola Berkelanjutan", summary: "Penerapan kebijakan tanpa bakar, pemupukan terukur, dan tata air lahan untuk menjaga daya dukung kebun jangka panjang.", practice: "Pemantauan kondisi lahan dan pemeliharaan drenase secara berkala.", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Kanopi hijau perkebunan sawit berkelanjutan", objectPosition: "center 35%" },
  { id: "keandalan", tag: "Kemitraan B2B", title: "Keandalan Pasokan PKS", summary: "Menyelaraskan tenaga pemanen dan armada truk sejak awal bulan agar ritme pengiriman ke pabrik pengolahan stabil.", practice: "Kalkulasi kapasitas HK dan ritase truk berdasarkan proyeksi tonase.", imageSrc: "/images/ops-transport.webp", imageAlt: "Koridor pengangkutan TBS menuju PKS mitra", objectPosition: "center 60%" },
];

export const EMERALD_DIVISIONS: readonly EmeraldDivisionItem[] = [
  { id: "pengelola", roleTitle: "Manajemen & Pengelola", cadence: "Evaluasi Bulanan & Komitmen PKS", scope: "Menetapkan rencana panen kebun, alokasi tenaga kerja serta armada, dan menyetujui komitmen volume ke pabrik mitra.", boundaries: "Mengakses ringkasan lintas blok, prediksi SHAP, dan kalkulator operasional tanpa mengubah log mentah lapangan.", accentHex: "#C6EE74", responsibilities: ["Menyelaraskan proyeksi TBS terhadap kapasitas olah PKS", "Memantau produktivitas antarblok (ton/ha) dan realisasi", "Menetapkan parameter standar pemanen dan armada"] },
  { id: "supervisor", roleTitle: "Supervisor Lapangan", cadence: "Pengawasan Harian & Mingguan", scope: "Mengawasi pusingan panen, sortasi fraksi matang di TPH, serta memverifikasi catatan anomali sebelum masuk basis data latih.", boundaries: "Berwenang menandai catatan valid atau dikoreksi dengan catatan audit, tanpa mengubah konfigurasi model ML.", accentHex: "#D7EE9E", responsibilities: ["Meninjau peringatan Isolation Forest atas angka produksi", "Memastikan disiplin waktu angkut dan pengutipan brondolan", "Memantau blok dengan produktivitas di bawah rata-rata kebun"] },
  { id: "pencatat", roleTitle: "Administrasi & Pencatatan", cadence: "Pencatatan Rutin Per Blok", scope: "Menginput catatan produksi bulanan, mengunggah berkas CSV terstruktur, dan memantau status pemeriksaan kewajaran data.", boundaries: "Fokus pada entri data operasional harian/bulanan tanpa akses aktivasi model maupun manajemen akun.", accentHex: "#C87A19", responsibilities: ["Mencatat tonase TBS, luas panen efektif, dan curah hujan", "Mengunggah rekap CSV fleksibel lintas afdeling", "Menindaklanjuti klarifikasi angka dari supervisor"] },
  { id: "admin", roleTitle: "Administrator Sistem", cadence: "Tata Kelola & Pemeliharaan Berkala", scope: "Mengelola hak akses peran (RBAC), master blok afdeling, pelatihan ulang serta aktivasi versi model AgroPlan, dan jejak audit.", boundaries: "Setiap perubahan akun, master blok, dan aktivasi model tercatat pada log audit internal.", accentHex: "#EDE8DC", responsibilities: ["Menjaga pemisahan wewenang lintas peran operasional", "Menjalankan evaluasi komparatif XGBoost vs Random Forest", "Memantau kesehatan layanan database dan mesin analitik"] },
];

export const CREAM_MILESTONES: readonly CreamMilestoneItem[] = [
  { id: "manual", phase: "Tahap Awal", title: "Pencatatan Terpisah per Afdeling", summary: "Rekap produksi bulanan dan pemantauan blok sebelumnya dikelola dalam lembar kerja terpisah sehingga rawan salah ketik dan lambat dikonsolidasikan.", evidence: "Menjadi dasar kebutuhan satu standar kode blok anonim lintas divisi." },
  { id: "sentralisasi", phase: "Standardisasi Data", title: "Konsolidasi Basis Data & Impor CSV Fleksibel", summary: "Seluruh 20 blok afdeling distandardisasi ke satu repositori terpusat dengan validasi skema otomatis dan penyimpanan kolom tambahan.", evidence: "Riwayat 36 bulan tertata rapi tanpa kehilangan variabel agronomi tambahan." },
  { id: "anomali", phase: "Kendali Mutu Data", title: "Deteksi Anomali Otomatis Berbasis Isolation Forest", summary: "Lonjakan tonase tidak wajar atau salah desimal langsung ditandai untuk diverifikasi pengawas lapangan sebelum dipakai pelatihan model.", evidence: "Meningkatkan kebersihan data historis tanpa penghapusan otomatis sepihak." },
  { id: "agroplan", phase: "Perencanaan Terpadu", title: "Proyeksi TBS, Penjelasan SHAP & Kalkulasi Armada", summary: "Manajemen kini memperoleh estimasi produksi per blok, faktor pendorong non-teknis Bahasa Indonesia, serta proyeksi kebutuhan HK dan truk.", evidence: "Mendukung keputusan operasional kebun dan kepastian jadwal pasokan PKS." },
];

export const BLOCK_CLUSTER_CARDS: readonly BlockClusterCard[] = [
  { id: "tm-muda", clusterCode: "Klaster TM Muda", ageRange: "Umur 7–9 thn", blockCount: "4 Blok", title: "Fase Pertumbuhan Produktif Awal", harvestCycle: "Rotasi 8–10 hari", focus: "Pemantauan kenaikan Berat Janjang Rata-Rata (BJR) dan keseimbangan pemupukan awal.", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Blok kelapa sawit fase tanaman menghasilkan muda", objectPosition: "center 30%", accentHex: "#D7EE9E" },
  { id: "tm-prima-1", clusterCode: "Klaster Prima I", ageRange: "Umur 10–13 thn", blockCount: "6 Blok", title: "Puncak Produktivitas Kanopi", harvestCycle: "Rotasi 7–8 hari", focus: "Kontributor utama tonase bulanan; prioritas kesiapan tim pemanen dan armada angkut.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Blok kelapa sawit fase puncak produktivitas", objectPosition: "center 50%", accentHex: "#C6EE74" },
  { id: "tm-prima-2", clusterCode: "Klaster Prima II", ageRange: "Umur 14–16 thn", blockCount: "5 Blok", title: "Stabilitas Tonase & Mutu Fraksi", harvestCycle: "Rotasi 7–9 hari", focus: "Penjagaan konsistensi pengutipan brondolan dan disiplin waktu angkut dari TPH.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Hasil panen tandan buah segar dari blok prima", objectPosition: "center 50%", accentHex: "#EDE8DC" },
  { id: "tm-dewasa", clusterCode: "Klaster Dewasa", ageRange: "Umur 17–19 thn", blockCount: "3 Blok", title: "Efisiensi Panen Pohon Tinggi", harvestCycle: "Rotasi 8–10 hari", focus: "Penyesuaian peralatan panen dan pengawasan mutu buah pada tajuk lebih tinggi.", imageSrc: "/images/about-estate.webp", imageAlt: "Blok perkebunan sawit dewasa dengan jalur inspeksi", objectPosition: "center 45%", accentHex: "#C87A19" },
  { id: "tm-tua", clusterCode: "Klaster Evaluasi", ageRange: "Umur 20–22 thn", blockCount: "2 Blok", title: "Persiapan Transisi Replanting", harvestCycle: "Rotasi 9–10 hari", focus: "Pemantauan tren produktivitas ton/ha sebagai dasar penjadwalan peremajaan bertahap.", imageSrc: "/images/partnership-banner.webp", imageAlt: "Area perkebunan kelapa sawit dalam evaluasi peremajaan", objectPosition: "center 60%", accentHex: "#1E4D36" },
];

export const ORBITAL_FACTORS: readonly OrbitalFactorItem[] = [
  { id: "hujan", shortLabel: "Curah Hujan", title: "Telemetri & Histori Curah Hujan", category: "Faktor Iklim", metric: "Lag 1–3 Bulan", description: "Pencatatan curah hujan bulanan membantu membaca pola musiman panen dan kesiapan akses jalan evakuasi buah.", accentHex: "#C6EE74" },
  { id: "umur", shortLabel: "Umur Tanaman", title: "Profil Umur & Kurva Produktivitas", category: "Faktor Agronomi", metric: "7–22 Tahun", description: "Umur tanaman menjadi variabel penting dalam model prediksi untuk membedakan potensi blok muda, prima, dan dewasa.", accentHex: "#D7EE9E" },
  { id: "luas", shortLabel: "Luas Efektif", title: "Luas Panen Efektif Per Blok", category: "Master Blok", metric: "20 Blok Anonim", description: "Setiap catatan produksi dibandingkan terhadap luas panen efektif untuk menghitung produktivitas ton/ha secara adil.", accentHex: "#EDE8DC" },
  { id: "armada", shortLabel: "Armada Truk", title: "Kapasitas & Ritase Angkutan", category: "Logistik Kebun", metric: "Rit/Hari", description: "Estimasi tonase harian dikonversi langsung menjadi kebutuhan unit truk dan ritase agar tidak terjadi antrean restan di TPH.", accentHex: "#C87A19" },
  { id: "pemanen", shortLabel: "Tenaga Pemanen", title: "Kebutuhan Hari Kerja (HK)", category: "Sumber Daya", metric: "Ton/HK/Hari", description: "Menghitung alokasi pemanen berdasarkan proyeksi panen, hari kerja efektif, dan cadangan buffer operasional.", accentHex: "#C6EE74" },
  { id: "anomali", shortLabel: "Audit Anomali", title: "Penyaringan Kewajaran Catatan", category: "Kualitas Data", metric: "Isolation Forest", description: "Mendeteksi salah input atau angka ekstrem sebelum data memengaruhi proyeksi dan perencanaan armada bulan berikutnya.", accentHex: "#D7EE9E" },
];
