import type { Role } from "@prisma/client";

export const ALL_ROLES: readonly Role[] = [
  "ADMIN",
  "PENGELOLA",
  "SUPERVISOR",
  "PETUGAS_PENCATAT",
];

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Administrator",
  PENGELOLA: "Pengelola Kebun",
  SUPERVISOR: "Supervisor Lapangan",
  PETUGAS_PENCATAT: "Petugas Pencatat",
};

export type NavItemId =
  | "overview"
  | "blocks"
  | "production"
  | "anomalies"
  | "forecasts"
  | "operations"
  | "models";

export type DashboardNavItem = {
  id: NavItemId;
  label: string;
  href: string;
  allowedRoles: readonly Role[];
};

export const DASHBOARD_NAV_ITEMS: readonly DashboardNavItem[] = [
  {
    id: "overview",
    label: "Ringkasan",
    href: "/dashboard",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "blocks",
    label: "Master Blok",
    href: "/blocks",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "production",
    label: "Produksi & CSV",
    href: "/production",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "anomalies",
    label: "Deteksi Anomali",
    href: "/anomalies",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "forecasts",
    label: "Prediksi & SHAP",
    href: "/forecasts",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
  {
    id: "operations",
    label: "Pemanen & Armada",
    href: "/operations",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
  {
    id: "models",
    label: "Model ML",
    href: "/models",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
];

export function canAccessRoles(
  userRole: Role,
  allowedRoles: readonly Role[],
): boolean {
  return allowedRoles.includes(userRole);
}

export function getNavItemsForRole(role: Role): DashboardNavItem[] {
  return DASHBOARD_NAV_ITEMS.filter((item) =>
    item.allowedRoles.includes(role),
  );
}
