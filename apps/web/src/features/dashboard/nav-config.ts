import type { ComponentType } from "react";
import { AlertTriangle, BarChart3, CheckSquare, ClipboardList, Cpu, FileSpreadsheet, GitCompare, Globe2, History, LayoutDashboard, MapPin, Scale, Settings, ShieldCheck, TrendingUp, Truck, Users, Wrench } from "lucide-react";
import type { NavGroupId, NavItemId } from "@/server/auth/roles";

export const NAV_ICONS: Record<NavItemId, ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard, map: Globe2, blocks: MapPin, production: FileSpreadsheet, anomalies: AlertTriangle,
  weighbridge: Scale, workLogs: ClipboardList, reconciliation: CheckSquare, masterOps: Wrench, forecasts: TrendingUp,
  operations: Truck, productivity: BarChart3, accuracy: GitCompare, models: Cpu, users: Users, audit: History, settings: Settings,
};

export const GROUP_ICONS: Record<NavGroupId, ComponentType<{ className?: string }>> = {
  main: LayoutDashboard, plantation: Globe2, production: FileSpreadsheet, analytics: TrendingUp, operations: Truck, admin: ShieldCheck,
};

export const GROUP_META: readonly { id: NavGroupId; label: string; itemIds: readonly NavItemId[] }[] = [
  { id: "main", label: "Utama", itemIds: ["overview"] },
  { id: "plantation", label: "Kebun & Peta", itemIds: ["map", "blocks"] },
  { id: "production", label: "Produksi & Data", itemIds: ["production", "anomalies"] },
  { id: "analytics", label: "Analitik & AI", itemIds: ["forecasts", "models", "productivity", "accuracy"] },
  { id: "operations", label: "Operasional Panen", itemIds: ["weighbridge", "workLogs", "reconciliation", "operations", "masterOps"] },
  { id: "admin", label: "Administrasi", itemIds: ["users", "audit", "settings"] },
];
