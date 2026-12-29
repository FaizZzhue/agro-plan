import type { SegmentedContact } from "@/types/public";

// Profil perusahaan demonstrasi terpusat agar mudah diganti ke entitas aktual.
export const COMPANY_PROFILE = {
  name: "PT Bumi Sawit Mandiri",
  shortName: "Bumi Sawit Mandiri",
  tagline: "Pengelolaan Perkebunan & Pemasok TBS Kelapa Sawit Terkelola",
  location: "Kabupaten Banyuasin, Sumatera Selatan",
  regionAddress: "Wilayah Operasional Perkebunan, Kabupaten Banyuasin, Sumatera Selatan, Indonesia",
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

export const CALIBRATED_DATA_FOOTNOTE = "Contoh tampilan data terkalibrasi";

export const SEGMENTED_CONTACTS: readonly SegmentedContact[] = [
  { unit: "Kemitraan PKS & Pengadaan", email: COMPANY_PROFILE.contact.email, scope: "Penjadwalan pasokan TBS, koordinasi kontrak, dan kunjungan kebun." },
  { unit: "Keberlanjutan & Agronomi", email: COMPANY_PROFILE.contact.sustainabilityEmail, scope: "Pendampingan Plasma/Swadaya, riset BMP, dan ketertelusuran blok." },
  { unit: "Kanal Pengaduan & Klarifikasi", email: COMPANY_PROFILE.contact.grievanceEmail, scope: "Pelaporan kendala operasional, tata kelola, dan klarifikasi mitra." },
];

export const COMPANY_MISSIONS: readonly string[] = [
  "Mengelola blok kebun kelapa sawit secara disiplin untuk menghasilkan pasokan TBS yang konsisten mutunya.",
  "Menjalankan perencanaan panen, alokasi tenaga pemanen, dan jadwal armada berbasis data historis terukur.",
  "Menjaga transparansi administrasi dan tata kelola lintas divisi demi membangun kepercayaan jangka panjang dengan mitra PKS.",
  "Meningkatkan efisiensi operasional secara bertahap melalui pemanfaatan sistem digital internal AgroPlan.",
];
