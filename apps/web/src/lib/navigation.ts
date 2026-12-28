export type CardNavLinkItem = {
  label: string;
  href: string;
  description: string;
};

export type CardNavGroup = {
  id: string;
  label: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
  links: readonly CardNavLinkItem[];
};

export const CARD_NAV_GROUPS: readonly CardNavGroup[] = [
  {
    id: "perusahaan",
    label: "Perusahaan",
    bgColor: "#132A1E",
    textColor: "#FFFFFF",
    mutedColor: "#B8D4C8",
    links: [
      {
        label: "Profil & Sejarah",
        href: "/tentang#profil",
        description: "Identitas entitas operasional di Kabupaten Banyuasin.",
      },
      {
        label: "Visi, Misi & Nilai",
        href: "/tentang#visi-misi",
        description: "Arah korporasi dan prinsip kerja jangka panjang.",
      },
      {
        label: "Struktur Divisi & Tata Kelola",
        href: "/tentang#divisi",
        description: "Pemisahan wewenang empat divisi operasional teraudit.",
      },
      {
        label: "Transformasi Digital",
        href: "/tentang#digital",
        description: "Kronologi penerapan sistem perencanaan AgroPlan.",
      },
    ],
  },
  {
    id: "operasional",
    label: "Operasional",
    bgColor: "#D7EE9E",
    textColor: "#132A1E",
    mutedColor: "#2C4E3C",
    links: [
      {
        label: "Rantai Nilai Kebun → PKS",
        href: "/operasional#rantai-nilai",
        description: "Lima tahapan terukur dari pemeliharaan hingga pengiriman.",
      },
      {
        label: "Standar Mutu TBS & BJR",
        href: "/operasional#mutu-tbs",
        description: "Parameter sortasi buah, disiplin ALB/FFA, dan BJR.",
      },
      {
        label: "Pengelolaan 20 Blok",
        href: "/operasional#blok",
        description: "Pemantauan spasial afdeling dan kode blok anonim.",
      },
      {
        label: "Analitik AgroPlan & SHAP",
        href: "/operasional#agroplan",
        description: "Komparasi model XGBoost vs Random Forest dan SHAP.",
      },
    ],
  },
  {
    id: "keberlanjutan",
    label: "Keberlanjutan",
    bgColor: "#1E4D36",
    textColor: "#FFFFFF",
    mutedColor: "#CBE3D7",
    links: [
      {
        label: "Agronomi & Lingkungan",
        href: "/keberlanjutan#lingkungan",
        description: "Tanpa bakar, pengendalian hama terpadu, dan tata air.",
      },
      {
        label: "Kemitraan Plasma & Swadaya",
        href: "/keberlanjutan#petani",
        description: "Model pendampingan BMP dan perencanaan replanting.",
      },
      {
        label: "Ketertelusuran & Etika Data",
        href: "/keberlanjutan#traceability",
        description: "Kode blok anonim dan prinsip sistem pendukung keputusan.",
      },
      {
        label: "Mekanisme Pengaduan",
        href: "/keberlanjutan#pengaduan",
        description: "Kanal klarifikasi dan pelaporan pemangku kepentingan.",
      },
    ],
  },
  {
    id: "informasi",
    label: "Informasi",
    bgColor: "#F2EFE7",
    textColor: "#132A1E",
    mutedColor: "#4A6157",
    links: [
      {
        label: "Skema Kemitraan PKS",
        href: "/kemitraan#skema",
        description: "Pasokan TBS terjadwal, logistik, dan riset agronomi.",
      },
      {
        label: "Pusat Dokumen & Ringkasan",
        href: "/informasi#dokumen",
        description: "Katalog ringkasan kebijakan, standar operasional, dan templat.",
      },
      {
        label: "Warta & Catatan Lapangan",
        href: "/informasi#warta",
        description: "Artikel edukasi agronomi, mutu panen, dan audit data.",
      },
      {
        label: "FAQ & Hubungi Kami",
        href: "/kemitraan#hubungi",
        description: "Pertanyaan calon mitra dan kontak tersegmen per divisi.",
      },
    ],
  },
] as const;

export const CARD_NAV_CTA = {
  label: "Portal Internal",
  href: "/login",
} as const;
