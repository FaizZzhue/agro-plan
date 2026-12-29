import type { NavMenuItem } from "@/types/navigation";

export const PUBLIC_NAV_ITEMS: readonly NavMenuItem[] = [
  { id: "beranda", label: "Beranda", href: "/" },
  { id: "tentang", label: "Tentang Kami", href: "/tentang" },
  {
    id: "operasional",
    label: "Operasional",
    href: "/operasional",
    children: [
      { label: "Kinerja & AgroPlan", href: "/operasional/agroplan" },
      { label: "Standar Mutu TBS", href: "/operasional/mutu-tbs" },
    ],
  },
  { id: "keberlanjutan", label: "Keberlanjutan", href: "/keberlanjutan" },
  {
    id: "kemitraan",
    label: "Kemitraan",
    href: "/kemitraan",
    children: [
      { label: "Pusat Dokumen", href: "/kemitraan/dokumen" },
      { label: "Warta Lapangan", href: "/kemitraan/warta" },
    ],
  },
];

export const PUBLIC_NAV_CTA = { label: "Portal Internal", href: "/login" } as const;
