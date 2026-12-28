/**
 * Konfigurasi identitas perusahaan & substansi industri terpusat untuk situs publik.
 * Catatan: Profil "PT Bumi Sawit Mandiri" berikut adalah profil perusahaan
 * demonstrasi agar seluruh informasi, alamat, dan kontak dapat diganti dari satu file.
 */

export const COMPANY_PROFILE = {
  name: "PT Bumi Sawit Mandiri",
  shortName: "Bumi Sawit Mandiri",
  tagline: "Pengelolaan Perkebunan & Pemasok TBS Kelapa Sawit Terkelola",
  location: "Kabupaten Banyuasin, Sumatera Selatan",
  regionAddress:
    "Wilayah Operasional Perkebunan, Kabupaten Banyuasin, Sumatera Selatan, Indonesia",
  internalSystemName: "AgroPlan",
  poweredByLabel: "Operasional Didukung oleh AgroPlan",
  copyright: "© 2026 PT Bumi Sawit Mandiri. Seluruh hak cipta dilindungi.",
  disclaimer:
    "PT Bumi Sawit Mandiri adalah profil perusahaan demonstrasi. Seluruh angka model prediksi dan grafik analitik AgroPlan merupakan contoh tampilan data terkalibrasi, bukan laporan keuangan atau audit lapangan entitas komersial tertentu.",
  contact: {
    email: "kemitraan@bumisawitmandiri.example",
    sustainabilityEmail: "keberlanjutan@bumisawitmandiri.example",
    grievanceEmail: "pengaduan@bumisawitmandiri.example",
    officeHours: "Senin – Jumat, 08.00 – 17.00 WIB",
    note: "Seluruh alamat email di atas merupakan kontak demonstrasi perusahaan.",
  },
} as const;

export const SEGMENTED_CONTACTS = [
  {
    unit: "Kemitraan PKS & Pengadaan",
    email: COMPANY_PROFILE.contact.email,
    scope: "Penjadwalan pasokan TBS, koordinasi kontrak, dan kunjungan kebun.",
  },
  {
    unit: "Keberlanjutan & Agronomi",
    email: COMPANY_PROFILE.contact.sustainabilityEmail,
    scope: "Pendampingan Plasma/Swadaya, riset BMP, dan ketertelusuran blok.",
  },
  {
    unit: "Kanal Pengaduan & Klarifikasi",
    email: COMPANY_PROFILE.contact.grievanceEmail,
    scope: "Pelaporan kendala operasional, tata kelola, dan klarifikasi mitra.",
  },
] as const;

export const CALIBRATED_DATA_FOOTNOTE = "Contoh tampilan data terkalibrasi";

export const GOVERNANCE_DIVISIONS = [
  {
    division: "Manajemen & Pengelola Kebun",
    scope: "Perencanaan strategis & komitmen pasokan",
    description:
      "Menetapkan target pasokan bulanan, meninjau proyeksi lintas afdeling, mengevaluasi produktivitas antarblok, serta memastikan keselarasan kapasitas panen dan pengiriman ke PKS mitra.",
  },
  {
    division: "Pengawasan Lapangan (Supervisor)",
    scope: "Kontrol mutu panen & verifikasi anomali",
    description:
      "Mengawasi pelaksanaan rotasi panen per blok, memeriksa kriteria kematangan buah dan brondolan, meninjau catatan anomali, serta mengoordinasikan regu pemanen dan armada.",
  },
  {
    division: "Administrasi & Pencatatan",
    scope: "Rekapitulasi produksi & dokumentasi blok",
    description:
      "Mengelola pencatatan hasil panen bulanan per blok melalui formulir terstandar maupun unggah CSV dengan pemeriksaan kewajaran otomatis dan arsip terstruktur.",
  },
  {
    division: "Administrator Sistem & Analitik",
    scope: "Keamanan akses, master blok & pemodelan",
    description:
      "Memelihara struktur 20 blok anonim, menegakkan otorisasi peran di sisi server, memantau log audit aktivitas, serta mengelola siklus evaluasi model AgroPlan.",
  },
] as const;

export const VALUE_CHAIN_STAGES = [
  {
    id: "agronomi",
    title: "Pemeliharaan & Agronomi",
    summary:
      "Pengelolaan blok tanaman berbasis kelompok umur (7–22 tahun), pemantauan histori curah hujan, pengendalian gulma dan hama terpadu, serta penjadwalan pemupukan sesuai kebutuhan afdeling.",
    monitoredParams: "Curah hujan bulanan, dosis pemupukan, umur tanaman, kondisi tata air",
    division: "Pengawasan Lapangan & Agronomi",
    output: "Peta kesiapan blok & jadwal pemeliharaan afdeling",
  },
  {
    id: "taksasi",
    title: "Taksasi & Proyeksi AgroPlan",
    summary:
      "Penyusunan estimasi produksi TBS bulanan per blok melalui sistem internal AgroPlan menggunakan histori 36 bulan, rentang ketidakpastian 80%, dan penjelasan faktor SHAP.",
    monitoredParams: "Histori produksi lag 1–3 bulan, musiman, umur sawit, luas panen efektif",
    division: "Manajemen & Administrator Analitik",
    output: "Proyeksi tonase per blok & estimasi kebutuhan pemanen/armada",
  },
  {
    id: "panen",
    title: "Panen & Seleksi Buah",
    summary:
      "Pelaksanaan rotasi panen terjadwal dengan pemeriksaan fraksi matang panen, pengutipan brondolan bersih di piringan, dan penataan tandan di Tempat Pengumpulan Hasil (TPH).",
    monitoredParams: "Fraksi kematangan tandan, kebersihan brondolan, berat janjang rata-rata (BJR)",
    division: "Pengawasan Lapangan (Supervisor)",
    output: "TBS terpilah siap muat di TPH sesuai standar fraksi matang",
  },
  {
    id: "verifikasi",
    title: "Verifikasi Timbang & Data",
    summary:
      "Pencatatan realisasi produksi per blok yang melewati validasi skema dan penyaringan anomali otomatis Isolation Forest untuk ditinjau manusia sebelum masuk laporan resmi.",
    monitoredParams: "Kewajaran ton/ha, lonjakan volume antarbulan, kelengkapan dokumen blok",
    division: "Administrasi & Supervisor Lapangan",
    output: "Rekap produksi bersih teraudit tanpa penghapusan data mentah",
  },
  {
    id: "pengiriman",
    title: "Pengiriman PKS Mitra",
    summary:
      "Penyelarasan ritase armada angkut dengan jadwal panen untuk meminimalkan waktu tunggu buah di TPH, menekan kenaikan kadar asam lemak bebas (ALB/FFA), dan menjaga kontinuitas olah pabrik.",
    monitoredParams: "Ketepatan waktu angkut, rasio muatan truk, catatan kedatangan PKS",
    division: "Koordinasi Armada & Manajemen",
    output: "Pasokan TBS segar terjadwal ke gerbang PKS mitra",
  },
] as const;

export const TBS_QUALITY_STANDARDS = [
  {
    parameter: "Kriteria Kematangan & Brondolan Bersih",
    target: "Fraksi matang panen dengan pengutipan brondolan tuntas di piringan dan TPH.",
    purpose: "Memaksimalkan potensi rendemen minyak dan menjaga keseragaman mutu kiriman.",
  },
  {
    parameter: "Disiplin Waktu Angkut (Pengendalian ALB / FFA)",
    target: "Pengangkutan terjadwal selaras ritme panen harian untuk menekan buah tertahan.",
    purpose: "Menahan laju kenaikan kadar asam lemak bebas (ALB/FFA) pasca-panen sebelum diolah PKS.",
  },
  {
    parameter: "Pemantauan Berat Janjang Rata-Rata (BJR)",
    target: "Pencatatan tren BJR per blok dan pembandingan antarperiode panen.",
    purpose: "Mendeteksi perubahan karakteristik tandan untuk evaluasi agronomi dan perencanaan angkut.",
  },
  {
    parameter: "Pengelompokan Performa Umur Tanaman (7–22 Tahun)",
    target: "Segmentasi analisis ton/ha berdasarkan kelas umur tanaman sawit tiap afdeling.",
    purpose: "Membedakan blok fase produktif prima dari blok yang memerlukan perhatian khusus atau persiapan peremajaan.",
  },
  {
    parameter: "Audit Kewajaran Input Data Produksi",
    target: "Validasi skema CSV dan pemeriksaan anomali Isolation Forest sebelum kompilasi.",
    purpose: "Mencegah kesalahan angka desimal atau pencilan merusak perencanaan pasokan bulanan.",
  },
] as const;

export const DUAL_TRACK_PARTNERSHIP = {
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
} as const;

export const SUSTAINABILITY_PRACTICES = [
  {
    id: "zero-burning",
    title: "Kebijakan Tanpa Bakar (Zero-Burning)",
    summary:
      "Pembukaan ulang, pembersihan lahan, maupun pengelolaan pelepah dan residu tanaman dilakukan secara mekanis serta organik tanpa pembakaran terbuka.",
    practices: [
      "Penyusunan pelepah sawit di gawangan mati untuk menjaga kelembapan tanah dan menambah bahan organik.",
      "Pemantauan rutin kondisi kebun pada musim kemarau sebagai bagian dari pencegahan risiko kebakaran lahan.",
    ],
  },
  {
    id: "ipm",
    title: "Pengendalian Hama Terpadu (IPM)",
    summary:
      "Mengutamakan keseimbangan ekosistem kebun melalui pemantauan ambang ekonomi hama dan pemanfaatan musuh alami sebelum intervensi selektif.",
    practices: [
      "Penanaman tanaman bermanfaat (beneficial plants) di pinggir blok untuk mendukung predator alami hama daun.",
      "Pencatatan insiden hama tingkat blok agar penanganan berlangsung terukur dan tidak berlebihan.",
    ],
  },
  {
    id: "water-fertilizer",
    title: "Tata Air & Efisiensi Pemupukan",
    summary:
      "Pengaturan parit drainase serta penyesuaian jadwal pemupukan mengikuti data curah hujan bulanan agar nutrisi terserap optimal dan tidak tercuci.",
    practices: [
      "Evaluasi histori curah hujan 1–2 bulan terhadap respon produksi sebagai bahan pertimbangan agronomis.",
      "Pemeliharaan jalur air dan konservasi area sempadan guna menjaga stabilitas kelembapan blok.",
    ],
  },
  {
    id: "post-harvest",
    title: "Penekanan Susut Pasca-Panen",
    summary:
      "Menyelaraskan proyeksi panen AgroPlan dengan jumlah regu pemanen dan ritase armada agar TBS segera terangkut dari TPH menuju pabrik mitra.",
    practices: [
      "Pengutipan brondolan secara disiplin untuk mengurangi kehilangan potensi minyak di lapangan.",
      "Pemantauan keterlambatan angkut guna menjaga kesegaran buah dan kestabilan mutu pasokan.",
    ],
  },
] as const;

export const RESOURCE_DOCUMENTS = [
  {
    id: "doc-kebijakan-mutu",
    category: "Kebijakan",
    status: "Ringkasan Web",
    title: "Pedoman Tata Kelola & Standar Mutu Pasokan TBS",
    updated: "2026",
    summary:
      "Menguraikan prinsip rotasi panen terjadwal, standar fraksi matang buah, pengutipan brondolan bersih, disiplin waktu angkut guna menahan kenaikan ALB/FFA, serta pemisahan wewenang 4 divisi dalam pelaporan tonase.",
    highlights: [
      "Pengawasan lapangan bertanggung jawab atas verifikasi mutu TPH dan tindak lanjut anomali.",
      "Seluruh catatan tonase bulanan tidak dihapus otomatis saat terindikasi anomali, melainkan masuk antrean tinjauan.",
    ],
  },
  {
    id: "doc-etika-ai",
    category: "Kebijakan",
    status: "Ringkasan Web",
    title: "Prinsip Ketertelusuran Blok & Etika Analitik Internal",
    updated: "2026",
    summary:
      "Menjelaskan batasan penggunaan sistem internal AgroPlan sebagai alat pendukung keputusan manajemen, penggunaan kode blok anonim pada tampilan eksternal, dan interpretasi nilai SHAP sebagai kontribusi statistik variabel.",
    highlights: [
      "Keputusan akhir agronomi dan operasional tetap berada pada pengelola dan tim lapangan.",
      "Hak akses data dibatasi berbasis peran di sisi server dengan jejak audit aktivitas.",
    ],
  },
  {
    id: "doc-sop-panen",
    category: "Operasional",
    status: "Ringkasan Web",
    title: "Ringkasan Alur Operasional Kebun ke PKS Mitra",
    updated: "2026",
    summary:
      "Memetakan lima tahap rantai nilai mulai dari pemeliharaan agronomi, taksasi bulanan, panen & seleksi buah, verifikasi timbang dan data, hingga penjadwalan armada angkut menuju PKS mitra.",
    highlights: [
      "Integrasi proyeksi tonase dengan kalkulator kebutuhan hari kerja pemanen (HK) dan ritase truk.",
      "Peta jalan pengembangan tahap berikutnya mencakup tiket jembatan timbang digital dan pemantauan restan TPH.",
    ],
  },
  {
    id: "doc-template-csv",
    category: "Operasional",
    status: "Templat Contoh",
    title: "Struktur Templat CSV Pencatatan Produksi Bulanan",
    updated: "2026",
    summary:
      "Spesifikasi kolom inti unggah produksi bulanan (kode blok, tahun, bulan, luas panen efektif, tonase TBS, curah hujan, dosis pemupukan) beserta dukungan atribut tambahan fleksibel untuk kebutuhan kebun mitra.",
    highlights: [
      "Validasi tipe numerik dan rentang wajar dilakukan di sisi server sebelum penyimpanan.",
      "Mendukung pemeriksaan anomali otomatis segera setelah berkas CSV diimpor.",
    ],
  },
  {
    id: "doc-evaluasi-model",
    category: "Analitik",
    status: "Templat Contoh",
    title: "Ringkasan Metodologi Evaluasi Model AgroPlan",
    updated: "2026",
    summary:
      "Menjelaskan pembagian data kronologis penuh per bulan (period-level split) untuk mencegah kebocoran data masa depan, perbandingan metrik XGBoost vs Random Forest, dan pembentukan rentang estimasi 80%.",
    highlights: [
      "Contoh data terkalibrasi: XGBoost R² 0,9621, RMSE 4,466 ton, MAPE 3,808% dibanding Random Forest R² 0,9445.",
      "Kontribusi fitur musiman digabungkan menjadi satu label mudah dibaca pada grafik SHAP.",
    ],
  },
  {
    id: "doc-panduan-kemitraan",
    category: "Kemitraan",
    status: "Ringkasan Web",
    title: "Panduan Pengajuan Kemitraan PKS & Koperasi",
    updated: "2026",
    summary:
      "Ringkasan tahapan penjajakan kerja sama pasokan TBS terjadwal, kolaborasi logistik, pendampingan Plasma/Swadaya, serta informasi awal yang disiapkan sebelum pertemuan teknis atau kunjungan kebun.",
    highlights: [
      "Komunikasi satu pintu melalui kontak tersegmen per divisi.",
      "Meliputi kerangka kerahasiaan data dan jadwal evaluasi berkala.",
    ],
  },
] as const;

export const FIELD_ARTICLES = [
  {
    id: "jeda-curah-hujan",
    category: "Agronomi & Analitik",
    readTime: "4 menit baca",
    title: "Pengaruh jeda curah hujan 1–2 bulan terhadap proyeksi panen TBS",
    excerpt:
      "Bagaimana pencatatan curah hujan historis dan pola musiman membantu tim kebun membaca fluktuasi pasokan lebih dini.",
    paragraphs: [
      "Produktivitas tandan buah segar kelapa sawit dipengaruhi oleh dinamika ketersediaan air tanah pada bulan-bulan sebelumnya. Fluktuasi curah hujan tidak selalu berdampak seketika pada bulan yang sama, melainkan sering tercermin pada perkembangan tandan dan bobot panen dalam jeda waktu berikutnya.",
      "Dalam praktik operasional PT Bumi Sawit Mandiri, pencatatan curah hujan bulanan per wilayah digabungkan dengan histori produksi lag 1 hingga 3 bulan serta pengodean pola musiman di sistem internal AgroPlan. Pendekatan ini membantu manajemen membedakan penurunan volume akibat siklus musiman wajar dari penurunan yang memerlukan evaluasi teknis di blok.",
      "Dengan membaca sinyal musiman dan rentang estimasi 80% sejak awal bulan, pengelola dapat menyusun ekspektasi volume yang lebih realistis kepada PKS mitra sekaligus menata jadwal pemeliharaan dan pemupukan pada periode curah hujan yang sesuai.",
    ],
  },
  {
    id: "sinkronisasi-panen-armada",
    category: "Mutu & Distribusi",
    readTime: "4 menit baca",
    title: "Menjaga mutu tandan buah melalui sinkronisasi siklus panen dan jadwal armada",
    excerpt:
      "Mengapa penyelarasan antara regu pemanen dan kapasitas truk angkut berperan penting menahan kenaikan ALB/FFA.",
    paragraphs: [
      "Mutu tandan buah segar sangat ditentukan oleh dua hal: ketepatan kematangan saat dipanen dan kecepatan pengangkutan dari Tempat Pengumpulan Hasil (TPH) menuju pabrik kelapa sawit. Tandan yang terlalu lama tertahan di lapangan berisiko mengalami peningkatan kadar asam lemak bebas (ALB/FFA).",
      "Untuk mengurangi risiko tersebut, perencanaan panen bulanan perlu diterjemahkan langsung menjadi estimasi hari kerja pemanen dan jumlah ritase truk per blok. Saat proyeksi volume meningkat pada bulan puncak, kebutuhan armada tambahan dapat dikoordinasikan sebelum panen dimulai, bukan secara mendadak setelah buah menumpuk di TPH.",
      "Kedisiplinan sinkronisasi ini tidak hanya melindungi kualitas bahan baku bagi PKS mitra, tetapi juga menekan biaya lembur tak terencana dan menjaga ritme rotasi panen tetap teratur di seluruh 20 blok afdeling.",
    ],
  },
  {
    id: "audit-anomali-produksi",
    category: "Tata Kelola Data",
    readTime: "3 menit baca",
    title: "Audit anomali catatan produksi sebelum evaluasi dosis pemupukan",
    excerpt:
      "Menyaring kesalahan pencatatan angka ekstrem agar keputusan agronomi dan pemodelan tetap bertumpu pada data bersih.",
    paragraphs: [
      "Keputusan evaluasi dosis pemupukan maupun identifikasi blok berproduktivitas rendah sangat bergantung pada keakuratan rekap panen bulanan. Satu kesalahan titik desimal atau kekeliruan entri tonase dapat membuat produktivitas ton/ha suatu blok terlihat melonjak atau anjlok secara semu.",
      "Melalui sistem internal AgroPlan, setiap input manual maupun unggahan CSV otomatis melewati aturan kewajaran agronomi dan deteksi anomali Isolation Forest. Catatan yang mencurigakan diberi tanda beserta penjelasan berbahasa Indonesia agar supervisor lapangan dapat memverifikasi dokumen sumbernya.",
      "Prinsip utama yang dijaga perusahaan adalah peninjauan oleh manusia tanpa penghapusan data otomatis. Dengan demikian, arsip tetap memiliki jejak audit lengkap sementara evaluasi agronomi dan pelatihan ulang model hanya menggunakan catatan yang telah terverifikasi.",
    ],
  },
] as const;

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

export const SHAP_OPERATIONAL_SAMPLE = [
  {
    feature: "Pola Musiman (Januari)",
    value: "Januari",
    shapTon: -8.44,
  },
  {
    feature: "Umur Tanaman Sawit",
    value: "11 tahun",
    shapTon: 5.0,
  },
  {
    feature: "Luas Panen Efektif",
    value: "42,5 ha",
    shapTon: -2.71,
  },
  {
    feature: "Dosis Pemupukan",
    value: "4.250 kg",
    shapTon: -2.43,
  },
  {
    feature: "Produksi Bulan Lalu",
    value: "89,5 ton",
    shapTon: -2.41,
  },
] as const;

export const MODEL_EVALUATION_SAMPLE = [
  {
    algorithm: "XGBoost",
    role: "Model Operasional Utama",
    mae: 3.568,
    rmse: 4.466,
    mape: 3.808,
    r2: 0.9621,
  },
  {
    algorithm: "Random Forest",
    role: "Model Pembanding",
    mae: 4.256,
    rmse: 5.404,
    mape: 4.493,
    r2: 0.9445,
  },
] as const;

export const PARTNER_FAQ_ITEMS = [
  {
    question: "Bagaimana mekanisme penjadwalan pasokan TBS ke PKS mitra?",
    answer:
      "Penjadwalan pasokan disusun berdasarkan proyeksi produksi bulanan per blok dari sistem internal AgroPlan yang dilengkapi rentang estimasi 80%, sehingga kapasitas pemanen dan armada angkut dapat disiapkan sebelum jadwal pengiriman.",
  },
  {
    question: "Bagaimana perusahaan menjaga mutu dan verifikasi tonase?",
    answer:
      "Setiap catatan produksi bulanan melewati validasi skema serta pemeriksaan anomali otomatis (Isolation Forest dan aturan kewajaran agronomi). Catatan yang mencurigakan ditinjau langsung oleh pengawas lapangan sebelum masuk rekap resmi.",
  },
  {
    question: "Bagaimana kerahasiaan data kemitraan dan blok kebun dijaga?",
    answer:
      "Seluruh akses sistem internal menerapkan pemisahan wewenang 4 divisi di sisi server, log audit aktivitas, serta penggunaan kode blok anonim pada tampilan eksternal untuk melindungi informasi komersial perusahaan dan mitra.",
  },
  {
    question:
      "Apakah angka dan grafik pada situs ini merupakan data aktual atau ilustrasi?",
    answer:
      "Seluruh grafik proyeksi, rincian SHAP, dan perbandingan metrik pemodelan yang ditampilkan di situs publik merupakan contoh tampilan data terkalibrasi untuk menggambarkan standar tata kelola operasional perusahaan.",
  },
  {
    question: "Bagaimana prosedur pengajuan pertemuan atau kunjungan kebun?",
    answer:
      "Calon mitra PKS, pembeli korporat, maupun lembaga riset dapat mengajukan permintaan melalui formulir pada halaman Kemitraan. Tim manajemen akan menindaklanjuti untuk penjadwalan diskusi dan koordinasi kunjungan.",
  },
] as const;
