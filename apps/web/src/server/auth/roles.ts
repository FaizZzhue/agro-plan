import type { Role } from "@prisma/client";

export const ACTIVE_ROLES: readonly Role[] = [
  "ADMIN",
  "SUPERVISOR",
  "PETUGAS_PENCATAT",
];

export const ALL_ROLES: readonly Role[] = [
  "ADMIN",
  "PENGELOLA",
  "SUPERVISOR",
  "PETUGAS_PENCATAT",
];

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Admin & Pengelola",
  PENGELOLA: "Admin & Pengelola",
  SUPERVISOR: "Supervisor Lapangan",
  PETUGAS_PENCATAT: "Petugas Pencatat",
};

export type NavItemId =
  | "overview"
  | "map"
  | "blocks"
  | "production"
  | "anomalies"
  | "weighbridge"
  | "workLogs"
  | "reconciliation"
  | "masterOps"
  | "forecasts"
  | "operations"
  | "productivity"
  | "accuracy"
  | "models"
  | "users"
  | "audit"
  | "settings";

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
    id: "map",
    label: "Peta Satelit",
    href: "/map",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
  {
    id: "blocks",
    label: "Master Blok",
    href: "/blocks",
    allowedRoles: ["ADMIN", "PENGELOLA", "PETUGAS_PENCATAT"],
  },
  {
    id: "production",
    label: "Produksi & CSV",
    href: "/production",
    allowedRoles: ["ADMIN", "PETUGAS_PENCATAT"],
  },
  {
    id: "anomalies",
    label: "Deteksi Anomali",
    href: "/anomalies",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "weighbridge",
    label: "Jembatan Timbang",
    href: "/weighbridge",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "workLogs",
    label: "Log Jam Kerja",
    href: "/work-logs",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "reconciliation",
    label: "Rekonsiliasi & Restan",
    href: "/reconciliation",
    allowedRoles: ALL_ROLES,
  },
  {
    id: "masterOps",
    label: "Master Operasional",
    href: "/master-ops",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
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
    id: "productivity",
    label: "Produktivitas Blok",
    href: "/productivity",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
  {
    id: "accuracy",
    label: "Prediksi vs Realisasi",
    href: "/accuracy",
    allowedRoles: ["ADMIN", "PENGELOLA", "SUPERVISOR"],
  },
  {
    id: "models",
    label: "Model ML",
    href: "/models",
    allowedRoles: ["ADMIN", "PENGELOLA"],
  },
  {
    id: "users",
    label: "Pengguna",
    href: "/users",
    allowedRoles: ["ADMIN"],
  },
  {
    id: "audit",
    label: "Log Audit",
    href: "/audit",
    allowedRoles: ["ADMIN", "PENGELOLA"],
  },
  {
    id: "settings",
    label: "Pengaturan",
    href: "/settings",
    allowedRoles: ALL_ROLES,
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

export type NavGroupId =
  | "main"
  | "plantation"
  | "production"
  | "analytics"
  | "operations"
  | "admin";

export type DashboardNavGroup = {
  id: NavGroupId;
  label: string;
  items: DashboardNavItem[];
};

const NAV_GROUP_DEFINITIONS: readonly {
  id: NavGroupId;
  label: string;
  itemIds: readonly NavItemId[];
}[] = [
  { id: "main", label: "Utama", itemIds: ["overview"] },
  { id: "plantation", label: "Kebun & Peta", itemIds: ["map", "blocks"] },
  {
    id: "production",
    label: "Produksi & Data",
    itemIds: ["production", "anomalies"],
  },
  {
    id: "analytics",
    label: "Analitik & AI",
    itemIds: ["forecasts", "models", "productivity", "accuracy"],
  },
  {
    id: "operations",
    label: "Operasional Panen",
    itemIds: ["weighbridge", "workLogs", "reconciliation", "operations", "masterOps"],
  },
  {
    id: "admin",
    label: "Administrasi",
    itemIds: ["users", "audit", "settings"],
  },
];

export function getNavGroupsForRole(role: Role): DashboardNavGroup[] {
  const allowedById = new Map(
    getNavItemsForRole(role).map((item) => [item.id, item]),
  );

  return NAV_GROUP_DEFINITIONS.map((group) => ({
    id: group.id,
    label: group.label,
    items: group.itemIds
      .map((id) => allowedById.get(id))
      .filter((item): item is DashboardNavItem => item !== undefined),
  })).filter((group) => group.items.length > 0);
}
