export type RibbonRitualItem = {
  id: string;
  shortTag: string;
  title: string;
  summary: string;
  technicalNote: string;
  indicators: readonly string[];
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export type PinnedTraceMode = "sumber" | "etika";

export type PinnedTraceCard = {
  id: string;
  mode: PinnedTraceMode;
  pillLabel: string;
  title: string;
  summary: string;
  trail: readonly string[];
  rotateDeg: number;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
};

export type FannedSchemeItem = {
  id: string;
  tag: string;
  title: string;
  shortPitch: string;
  requirements: readonly string[];
  initialFlow: string;
  bgHex: string;
  textHex: string;
  mutedHex: string;
};

export type WartaCategory = "Semua" | "Agronomi" | "Mutu Panen" | "Tata Kelola Data";

export type WartaOverlayItem = {
  id: string;
  tier: "top" | "bottom";
  category: Exclude<WartaCategory, "Semua">;
  readTime: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
  paragraphs: readonly string[];
};

export const RIBBON_RITUALS: readonly RibbonRitualItem[] = [
  { id: "tanpa-bakar", shortTag: "Lahan", title: "Kebijakan Tanpa Bakar", summary: "Pembukaan, sanitasi, dan peremajaan lahan dilakukan secara mekanis tanpa pembakaran terbuka.", technicalNote: "Pelepah hasil pemangkasan ditata pada gawangan mati untuk menjaga kelembapan tanah dan menambah bahan organik alami.", indicators: ["Pengawasan area rawan kering secara rutin", "Penataan pelepah teratur di antar-baris pohon"], bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8" },
  { id: "ipm", shortTag: "Proteksi", title: "Pengendalian Hama Terpadu", summary: "Pemantauan populasi hama daun dan tikus secara berkala sebelum menentukan tindakan pengendalian selektif.", technicalNote: "Memanfaatkan tanaman inang predator alami di pinggir blok untuk menekan ketergantungan pada bahan kimia berlebih.", indicators: ["Sensus serangan daun per blok afdeling", "Pemeliharaan tanaman bermanfaat di tepi jalan panen"], bgHex: "#C6EE74", textHex: "#132A1E", mutedHex: "#244735" },
  { id: "tata-air", shortTag: "Hidrologi", title: "Tata Air Lahan", summary: "Pemeliharaan parit drenase dan saluran kolektor guna mencegah genangan saat puncak musim hujan.", technicalNote: "Kelancaran saluran air membantu kesehatan akar serabut sekaligus menjaga kondisi badan jalan evakuasi buah tetap kering.", indicators: ["Pembersihan saluran tersier berkala", "Pemantauan tinggi muka air pada blok rendah"], bgHex: "#1E4D36", textHex: "#FFFFFF", mutedHex: "#CDE3DA" },
  { id: "pemupukan", shortTag: "Nutrisi", title: "Efisiensi Pemupukan", summary: "Aplikasi pupuk disesuaikan dengan fase umur tanaman dan kondisi curah hujan agar serapan hara optimal.", technicalNote: "Pencatatan dosis pemupukan per blok disimpan bersama histori tonase untuk mengevaluasi respons produktivitas.", indicators: ["Penjadwalan aplikasi menghindari hujan ekstrem", "Pencatatan realisasi pupuk di setiap blok"], bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157" },
  { id: "susut", shortTag: "Pasca-Panen", title: "Penekanan Susut Pasca-Panen", summary: "Pengutipan brondolan tuntas dan evakuasi buah kurang dari 24 jam agar potensi rendemen tetap terjaga.", technicalNote: "Setiap tandan yang dipanen dicocokkan terhadap kapasitas angkut harian guna meminimalkan buah tertinggal di TPH.", indicators: ["Pemeriksaan kebersihan piringan pasca-panen", "Pemantauan ketepatan jadwal kirim ke PKS"], bgHex: "#C87A19", textHex: "#FFFFFF", mutedHex: "#FCE8CE" },
];

export const PINNED_TRACE_CARDS: readonly PinnedTraceCard[] = [
  { id: "kode-blok", mode: "sumber", pillLabel: "Kode Blok Anonim", title: "Identitas Asal Buah Per Afdeling", summary: "Setiap pengiriman TBS merujuk pada kode blok anonim yang tercatat sejak pemanenan di lapangan.", trail: ["Panen blok terdaftar (mis. AFD1-B01)", "Pencatatan janjang & brondolan di TPH", "Pemuatan armada sesuai jadwal kirim", "Penerimaan & pencocokan di PKS mitra"], rotateDeg: -2.2, imageSrc: "/images/hero-plantation.webp", imageAlt: "Blok perkebunan sawit dengan identifikasi kode afdeling", objectPosition: "center 45%" },
  { id: "rekap-tph", mode: "sumber", pillLabel: "Jejak TPH → PKS", title: "Keselarasan Volume Lapangan & Pabrik", summary: "Catatan produksi per blok disinkronkan secara rutin sehingga asal buah dan konsistensi tonase dapat ditelusuri.", trail: ["Rekap tonase bulanan per blok aktif", "Pemeriksaan kewajaran produktivitas ton/ha", "Komparasi proyeksi terhadap realisasi aktual", "Dokumentasi ringkasan untuk mitra PKS"], rotateDeg: 2.0, imageSrc: "/images/ops-transport.webp", imageAlt: "Jalur pengangkutan TBS dari TPH menuju PKS", objectPosition: "center 55%" },
  { id: "validasi-manusia", mode: "etika", pillLabel: "Kendali Manusia", title: "Analitik Sebagai Pendukung Keputusan", summary: "AgroPlan tidak pernah menghapus catatan secara otomatis; setiap anomali wajib ditinjau pengawas berwenang.", trail: ["Deteksi angka ekstrem oleh Isolation Forest", "Status flag OPEN masuk antrean supervisor", "Pemeriksaan lapangan & koreksi berjejak", "Catatan audit tersimpan permanen"], rotateDeg: -1.8, imageSrc: "/images/about-estate.webp", imageAlt: "Pengawasan lapangan perkebunan kelapa sawit", objectPosition: "center 50%" },
  { id: "transparansi-shap", mode: "etika", pillLabel: "Transparansi SHAP", title: "Penjelasan Faktor Non-Teknis", summary: "Setiap proyeksi bulanan disertai uraian faktor pendorong dan penahan agar mudah dikritisi oleh manajemen.", trail: ["Evaluasi kronologis XGBoost vs Random Forest", "Perhitungan kontribusi SHAP per variabel", "Terjemahan faktor ke Bahasa Indonesia lugas", "Pelabelan jujur atas data uji terkalibrasi"], rotateDeg: 2.4, imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Kanopi kebun sawit dikelola secara transparan", objectPosition: "center 35%" },
];

export const FANNED_TRIO_SCHEMES: readonly FannedSchemeItem[] = [
  { id: "pasokan-tbs", tag: "Pabrik Kelapa Sawit", title: "Pasokan TBS Terjadwal", shortPitch: "Komitmen volume bulanan berbasis proyeksi blok dan jadwal kirim konsisten untuk mendukung kapasitas olah PKS mitra.", requirements: ["Kesepakatan jadwal penerimaan harian & standar fraksi matang", "Koordinasi komunikasi operasional antara kebun dan stasiun sortasi", "Evaluasi mutu serta realisasi volume secara berkala"], initialFlow: "Pengajuan profil kebutuhan olah → pembahasan estimasi pasokan bulanan → kunjungan lokasi kebun.", bgHex: "#132A1E", textHex: "#FFFFFF", mutedHex: "#B8D4C8" },
  { id: "logistik", tag: "Transportasi & Armada", title: "Kolaborasi Logistik & Armada", shortPitch: "Penyelarasan kapasitas truk, jadwal muat TPH, dan ritase harian agar evakuasi hasil panen tuntas dalam 24 jam.", requirements: ["Kesiapan armada terawat sesuai kapasitas tonase angkut", "Kepatuhan waktu muat di TPH dan disiplin keselamatan jalan kebun", "Pelaporan realisasi ritase dan waktu antre di PKS"], initialFlow: "Pemetaan proyeksi tonase harian → penyesuaian kebutuhan unit truk → uji coba rute angkut.", bgHex: "#C6EE74", textHex: "#132A1E", mutedHex: "#244735" },
  { id: "riset", tag: "Agronomi & Akademik", title: "Kemitraan Riset Agronomi", shortPitch: "Kolaborasi kajian pemupukan berimbang, dinamika BJR, serta penguatan model peramalan berbasis data perkebunan.", requirements: ["Ruang lingkup kajian terukur dan berorientasi praktik kebun", "Kepatuhan pada anonimisasi kode blok dan etika penggunaan data", "Berbagi temuan evaluatif untuk peningkatan praktik lapangan"], initialFlow: "Penyampaian kerangka kajian → penelaahan ruang lingkup data anonim → kesepakatan kolaborasi.", bgHex: "#EDE8DC", textHex: "#132A1E", mutedHex: "#4A6157" },
];

export const WARTA_CATEGORIES: readonly WartaCategory[] = ["Semua", "Agronomi", "Mutu Panen", "Tata Kelola Data"];

export const WARTA_OVERLAY_ARTICLES: readonly WartaOverlayItem[] = [
  { id: "jeda-curah-hujan", tier: "top", category: "Agronomi", readTime: "4 menit baca", title: "Membaca Pola Musiman & Jeda Curah Hujan terhadap Produksi TBS", excerpt: "Mengapa perubahan curah hujan tidak langsung tampak pada tonase bulan berjalan, melainkan memengaruhi dinamika panen bulan-bulan berikutnya.", imageSrc: "/images/sustainability-canopy.webp", imageAlt: "Kanopi kebun kelapa sawit di bawah awan hujan", objectPosition: "center 35%", paragraphs: ["Dalam budidaya kelapa sawit, kondisi ketersediaan air pada periode sebelumnya berperan penting dalam pembentukan tandan dan bobot buah. Oleh sebab itu, catatan curah hujan bulanan perlu dibaca secara kronologis bersama riwayat panen blok.", "Melalui pencatatan konsisten per blok, tim pengelola dapat membedakan penurunan sementara akibat pola musiman dari kendala teknis seperti keterlambatan panen atau kebutuhan penyesuaian pemupukan.", "Pendekatan ini membantu perusahaan menyusun jadwal tenaga pemanen yang lebih realistis sebelum memasuki bulan puncak maupun bulan landai."] },
  { id: "disiplin-alb", tier: "top", category: "Mutu Panen", readTime: "3 menit baca", title: "Sinkronisasi Rotasi Panen & Armada untuk Menahan Kenaikan ALB", excerpt: "Ketepatan waktu evakuasi dari TPH ke pabrik kelapa sawit merupakan kunci menjaga kesegaran buah dan mengurangi potongan refaksi.", imageSrc: "/images/ops-harvest.webp", imageAlt: "Tandan buah segar tersusun rapi siap diangkut", objectPosition: "center 50%", paragraphs: ["Buah kelapa sawit yang telah dipanen mengalami proses biokimia alami yang meningkatkan kadar Asam Lemak Bebas (ALB/FFA) apabila terlalu lama tertahan di lapangan atau mengalami memar berlebih.", "Dengan memetakan estimasi volume panen lebih awal, supervisor dapat menyesuaikan jumlah ritase armada truk pada blok berpotensi tinggi sehingga penumpukan restan di TPH dapat ditekan.", "Disiplin pengutipan brondolan bersih dan pemotongan tangkai sesuai standar juga memperkuat posisi kemitraan jangka panjang bersama pabrik pengolahan."] },
  { id: "audit-anomali", tier: "bottom", category: "Tata Kelola Data", readTime: "4 menit baca", title: "Mengapa Verifikasi Manusia Tetap Utama di Balik Deteksi Anomali", excerpt: "Otomasi penyaringan data mempercepat penemuan salah ketik, tetapi keputusan koreksi harus selalu berada pada pengawas lapangan.", imageSrc: "/images/hero-plantation.webp", imageAlt: "Hamparan blok kelapa sawit yang terpantau datanya", objectPosition: "center 50%", paragraphs: ["Kesalahan input seperti pergeseran tanda desimal atau tertukarnya angka antarblok dapat mengacaukan proyeksi volume bulanan jika langsung masuk ke pelatihan model.", "Sistem internal AgroPlan menggunakan Isolation Forest untuk menandai catatan yang menyimpang jauh dari kebiasaan blok tersebut. Namun, sistem tidak menghapus data secara sepihak.", "Supervisor meninjau setiap tanda peringatan bersama bukti lapangan sebelum memutuskan valid atau dikoreksi, sehingga jejak audit tetap utuh dan dapat dipertanggungjawabkan."] },
  { id: "pembacaan-shap", tier: "bottom", category: "Tata Kelola Data", readTime: "3 menit baca", title: "Menerjemahkan Faktor Prediksi SHAP ke Keputusan Harian Kebun", excerpt: "Angka peramalan menjadi jauh lebih berguna bagi pengelola saat disertai penjelasan mengapa sebuah blok diperkirakan naik atau turun.", imageSrc: "/images/about-estate.webp", imageAlt: "Jalur inspeksi perkebunan kelapa sawit", objectPosition: "center 45%", paragraphs: ["Manajemen perkebunan membutuhkan lebih dari sekadar angka proyeksi tonase. Mengetahui apakah penurunan berasal dari pola musiman bulan berjalan atau faktor luas panen efektif membantu menentukan langkah tindak lanjut yang tepat.", "Pada tampilan analitik internal, kontribusi tiap variabel diringkas dalam kalimat Bahasa Indonesia yang lugas sehingga mudah dibahas dalam rapat operasional lintas divisi.", "Transparansi inilah yang membangun kepercayaan tim lapangan terhadap perencanaan berbasis data."] },
];
