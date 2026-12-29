export type ScenicZoneItem = {
  id: string;
  regionTag: string;
  title: string;
  summary: string;
  metric: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
};

export type IsometricStepItem = {
  id: string;
  label: string;
  title: string;
  summary: string;
  monitoredParams: string;
  division: string;
  output: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export type TiltedQualityItem = {
  id: string;
  stage: string;
  title: string;
  target: string;
  detail: string;
  impact: string;
  rotateDeg: number;
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export type MosaicPhotoItem = {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
  aspectClass: string;
  desktopPosClass: string;
  parallaxY: number;
};

export type FolderSheetItem = {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  highlights: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
  btnClass: string;
};

export const SCENIC_ZONES: readonly ScenicZoneItem[] = [
  { id: "pembibitan", regionTag: "Afdeling Pembinaan", title: "Area Pembibitan & Perawatan", summary: "Pemeliharaan piringan, pemupukan berimbang, dan pengamatan kesehatan tajuk pada fase tanaman muda sebelum panen perdana.", metric: "Umur 3–6 thn", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Barisan kanopi kelapa sawit muda yang terawat rapi", objectPosition: "center 35%" },
  { id: "produktif", regionTag: "Afdeling Inti", title: "Blok Produktif Terkelola", summary: "Pengelolaan 20 blok anonim dengan rotasi panen 7–10 hari guna menjaga kematangan fraksi buah dan kestabilan tonase bulanan.", metric: "20 Blok Aktif", imageSrc: "/images/hero-plantation.webp", imageAlt: "Hamparan blok kelapa sawit produktif PT Bumi Sawit Mandiri", objectPosition: "center 55%" },
  { id: "tph", regionTag: "Titik Kumpul", title: "Titik Pengumpulan Hasil (TPH)", summary: "Sortasi awal tandan matang, pengutipan brondolan bersih, serta pencatatan janjang sebelum pemuatan ke armada angkut.", metric: "Sortasi Fraksi", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar tersusun di Titik Pengumpulan Hasil", objectPosition: "center 50%" },
  { id: "distribusi", regionTag: "Koridor Angkut", title: "Akses Distribusi ke PKS Mitra", summary: "Penyelarasan kapasitas truk dan ritase harian terhadap proyeksi panen agar buah tiba tepat waktu dan menekan kenaikan ALB.", metric: "< 24 Jam Olah", imageSrc: "/images/ops-transport.webp", imageAlt: "Jalur pengangkutan TBS menuju pabrik kelapa sawit mitra", objectPosition: "center 60%" },
  { id: "audit", regionTag: "Tata Kelola", title: "Inspeksi & Verifikasi Blok", summary: "Pemantauan akses jalan panen, drenase lahan, dan validasi angka produksi lintas empat divisi operasional secara berkala.", metric: "4 Divisi Audit", imageSrc: "/images/about-estate.webp", imageAlt: "Jalur inspeksi antarblok perkebunan kelapa sawit", objectPosition: "center 40%" },
];

export const ISOMETRIC_WORKFLOW_STEPS: readonly IsometricStepItem[] = [
  { id: "perawatan", label: "Agronomi", title: "Pemeliharaan & Pemupukan Blok", summary: "Pengawasan jadwal pemupukan, perawatan piringan, dan kondisi lahan sesuai umur tanaman di setiap blok afdeling.", monitoredParams: "Dosis pupuk, curah hujan bulanan, umur tanaman", division: "Supervisor Lapangan", output: "Kesiapan buah matang optimal di pohon", bgHex: "#F7F6F2", textHex: "#132A1E", mutedHex: "#4A6157" },
  { id: "panen", label: "Pemanenan", title: "Panen Terjadwal & Pengutipan TPH", summary: "Pemanenan mengikuti pusingan blok agar fraksi matang seragam dan brondolan terkutip bersih di piringan hingga TPH.", monitoredParams: "Rotasi panen, jumlah janjang, brondolan bersih", division: "Administrasi & Pencatatan", output: "Tandan buah segar siap angkut di TPH", bgHex: "#C6EE74", textHex: "#132A1E", mutedHex: "#234634" },
  { id: "validasi", label: "Audit Data", title: "Verifikasi Kewajaran Catatan", summary: "Pemeriksaan angka produksi bulanan melalui deteksi anomali otomatis guna menyaring salah ketik sebelum analitik.", monitoredParams: "Tonase TBS, luas panen efektif, produktivitas ton/ha", division: "Supervisor & Administrator", output: "Rekam produksi bersih dan terverifikasi", bgHex: "#1E4D36", textHex: "#FFFFFF", mutedHex: "#C7E0D5" },
  { id: "proyeksi", label: "AgroPlan", title: "Proyeksi Produksi & Penjelasan SHAP", summary: "Peramalan tonase TBS bulan berikutnya lengkap dengan faktor pendorong dan penahan non-teknis bagi manajemen.", monitoredParams: "Histori 36 bulan, pola musiman, luas panen efektif", division: "Manajemen & Pengelola", output: "Target volume bulanan dan rentang estimasi", bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8" },
  { id: "distribusi", label: "Logistik PKS", title: "Alokasi Pemanen & Pengiriman PKS", summary: "Penyelarasan jumlah tenaga pemanen (HK) dan ritase truk agar pengiriman ke PKS mitra sesuai jadwal olah harian.", monitoredParams: "Kebutuhan HK, kapasitas truk, jadwal terima PKS", division: "Manajemen & Logistik", output: "Pasokan TBS tepat waktu dengan mutu terjaga", bgHex: "#C87A19", textHex: "#FFFFFF", mutedHex: "#FCE8CE" },
];

export const TILTED_QUALITY_STEPS: readonly TiltedQualityItem[] = [
  { id: "kematangan", stage: "Di Pohon & Piringan", title: "Kematangan Fraksi Panen", target: "Panen pada fraksi matang optimal dengan brondolan alami sebagai indikator", detail: "Pemanen hanya menurunkan tandan yang memenuhi kriteria fraksi matang agar potensi rendemen minyak optimal terjaga dan buah mentah dapat ditekan.", impact: "Menjaga konsistensi mutu buah yang masuk ke stasiun penerima PKS mitra.", rotateDeg: -3.5, bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157" },
  { id: "waktu-angkut", stage: "TPH ke Pabrik", title: "Disiplin Waktu & Kendali ALB", target: "Pengangkutan terjadwal kurang dari 24 jam sejak panen", detail: "Penjadwalan armada diselaraskan dengan proyeksi volume per blok untuk menekan penumpukan restan di TPH dan menahan laju kenaikan Asam Lemak Bebas (ALB/FFA).", impact: "Mempertahankan kesegaran TBS saat tiba di jembatan timbang pabrik.", rotateDeg: 2.8, bgHex: "#D7EE9E", textHex: "#132A1E", mutedHex: "#244735" },
  { id: "sortasi", stage: "Pemeriksaan Mutu", title: "Sortasi, Brondolan & Tren BJR", target: "Pengutipan brondolan bersih dan pemantauan Berat Janjang Rata-Rata", detail: "Pengawas lapangan memantau kebersihan brondolan dari pasir atau sampah serta mencatat perkembangan BJR tiap blok sebagai umpan balik pemeliharaan.", impact: "Meminimalkan potongan refaksi dan memberi sinyal dini kondisi tanaman.", rotateDeg: -2.2, bgHex: "#1E4D36", textHex: "#FFFFFF", mutedHex: "#C7E0D5" },
  { id: "audit-input", stage: "Sistem Internal", title: "Audit Kewajaran Catatan Data", target: "Validasi manusia atas setiap lonjakan atau anomali pencatatan", detail: "Catatan produksi yang menyimpang tajam ditandai otomatis oleh Isolation Forest untuk diperiksa pengawas tanpa menghapus data secara sepihak.", impact: "Menjaga keandalan basis data historis untuk perencanaan bulan berikutnya.", rotateDeg: 3.2, bgHex: "#F7F6F2", textHex: "#132A1E", mutedHex: "#4A6157" },
];

export const MOSAIC_GALLERY_ITEMS: readonly MosaicPhotoItem[] = [
  { id: "kanopi-pagi", title: "Kanopi Blok Produktif", category: "Lingkungan Kebun", caption: "Barisan tajuk kelapa sawit yang tertata membantu penetrasi cahaya merata dan memudahkan inspeksi piringan antarblok.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Hamparan kanopi kelapa sawit di bawah cahaya pagi", objectPosition: "center 40%", aspectClass: "aspect-[4/3]", desktopPosClass: "lg:top-0 lg:left-[2%] lg:w-[22%]", parallaxY: -22 },
  { id: "tbs-tph", title: "Penataan TBS di TPH", category: "Mutu Panen", caption: "Tandan buah segar disusun rapi di Tempat Pengumpulan Hasil untuk memudahkan perhitungan janjang dan pemeriksaan fraksi matang.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar tertata rapi di titik pengumpulan hasil", objectPosition: "center 50%", aspectClass: "aspect-[3/4]", desktopPosClass: "lg:top-[6%] lg:right-[4%] lg:w-[19%]", parallaxY: -28 },
  { id: "jalur-inspeksi", title: "Akses Jalan Inspeksi", category: "Infrastruktur Blok", caption: "Perawatan jalan kebun memastikan pergerakan pengawas dan evakuasi hasil panen tetap lancar sepanjang musim hujan maupun kemarau.", imageSrc: "/images/about-estate.webp", imageAlt: "Jalur inspeksi perkebunan kelapa sawit antarblok", objectPosition: "center 55%", aspectClass: "aspect-[4/3]", desktopPosClass: "lg:top-[44%] lg:left-[0%] lg:w-[20%]", parallaxY: 16 },
  { id: "koridor-angkut", title: "Evakuasi & Armada Angkut", category: "Logistik Kebun", caption: "Koordinasi ritase armada truk dengan estimasi panen harian menekan risiko buah menginap di lapangan.", imageSrc: "/images/ops-transport.webp", imageAlt: "Jalur distribusi dan armada pengangkutan kebun", objectPosition: "center 55%", aspectClass: "aspect-[16/10]", desktopPosClass: "lg:bottom-[2%] lg:left-[18%] lg:w-[24%]", parallaxY: 26 },
  { id: "lanskap-hijau", title: "Tata Ruang & Konservasi", category: "Keberlanjutan", caption: "Penerapan kebijakan tanpa bakar dan pengelolaan tata air lahan menjaga kestabilan kelembapan tanah serta kelestarian kebun.", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Lanskap perkebunan sawit hijau dengan tata kelola berkelanjutan", objectPosition: "center 35%", aspectClass: "aspect-[4/3]", desktopPosClass: "lg:bottom-[4%] lg:right-[16%] lg:w-[23%]", parallaxY: 22 },
  { id: "fajar-afdeling", title: "Koordinasi Pagi Afdeling", category: "Operasional Harian", caption: "Persiapan tim pemanen, pembagian blok kerja, dan pengecekan armada dimulai sejak pagi untuk mengejar jadwal terima PKS.", imageSrc: "/images/partnership-banner.webp", imageAlt: "Suasana pagi perkebunan kelapa sawit siap beroperasi", objectPosition: "center 45%", aspectClass: "aspect-[3/4]", desktopPosClass: "lg:top-[42%] lg:right-[1%] lg:w-[18%]", parallaxY: -14 },
];

export const LAYERED_FOLDER_ITEMS: readonly FolderSheetItem[] = [
  { id: "kemitraan", tabLabel: "Kemitraan B2B", title: "Skema Pasokan TBS & Kolaborasi PKS Mitra", description: "Terbuka untuk perjanjian pasokan terjadwal, sinkronisasi armada angkut, serta pertukaran data proyeksi volume bulanan bagi pabrik pengolahan.", highlights: ["Jadwal pengiriman terukur berbasis blok", "Kontak khusus divisi kemitraan & operasional", "Kunjungan lapangan dan klarifikasi standar mutu"], ctaLabel: "Buka Halaman Kemitraan", ctaHref: "/kemitraan", bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8", btnClass: "bg-[#C6EE74] text-[#132A1E] hover:bg-[#d7f396]" },
  { id: "dokumen", tabLabel: "Pusat Dokumen", title: "Ringkasan Pedoman Mutu, Etika Data & Templat", description: "Telusuri ringkasan web mengenai standar operasional panen, tata kelola etika analitik, serta templat contoh pencatatan produksi CSV.", highlights: ["Ringkasan pedoman kematangan & disiplin ALB", "Prinsip ketertelusuran berbasis kode blok anonim", "Templat contoh struktur pencatatan produksi"], ctaLabel: "Buka Pusat Dokumen", ctaHref: "/kemitraan/dokumen", bgHex: "#1E4D36", textHex: "#FFFFFF", mutedHex: "#CDE3DA", btnClass: "bg-white text-[#132A1E] hover:bg-[#C6EE74]" },
  { id: "warta", tabLabel: "Warta Lapangan", title: "Catatan Agronomi, Mutu Panen & Tata Kelola Data", description: "Artikel edukasi ringkas mengenai praktik pengelolaan blok kelapa sawit, pengendalian susut pasca-panen, dan pemanfaatan analitik transparan.", highlights: ["Menjaga disiplin waktu angkut guna menahan ALB", "Membaca faktor pendorong hasil panen non-teknis", "Peran verifikasi manusia atas deteksi anomali"], ctaLabel: "Baca Warta Lapangan", ctaHref: "/kemitraan/warta", bgHex: "#C87A19", textHex: "#FFFFFF", mutedHex: "#FCE8CE", btnClass: "bg-[#132A1E] text-white hover:bg-[#1E4D36]" },
  { id: "agroplan", tabLabel: "Kinerja & AgroPlan", title: "Evaluasi Model Prediksi & Penjelasan Faktor SHAP", description: "Tinjau perbandingan performa XGBoost dan Random Forest beserta contoh tampilan data terkalibrasi blok AFD1-B01 dan rencana pengembangan fitur harian.", highlights: ["Komparasi metrik R², RMSE, dan MAPE kronologis", "Grafik diverging SHAP non-teknis Bahasa Indonesia", "Peta jalan jembatan timbang & log kerja pemanen"], ctaLabel: "Lihat Kinerja & AgroPlan", ctaHref: "/operasional/agroplan", bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157", btnClass: "bg-[#132A1E] text-white hover:bg-[#1E4D36]" },
];
