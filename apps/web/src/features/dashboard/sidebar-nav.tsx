"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Cpu,
  FileSpreadsheet,
  LayoutDashboard,
  MapPin,
  TrendingUp,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DashboardNavItem, NavItemId } from "@/server/auth/roles";

const NAV_ICONS: Record<NavItemId, React.ComponentType<{ className?: string }>> =
  {
    overview: LayoutDashboard,
    blocks: MapPin,
    production: FileSpreadsheet,
    anomalies: AlertTriangle,
    forecasts: TrendingUp,
    operations: Truck,
    models: Cpu,
  };

type SidebarNavProps = {
  items: readonly DashboardNavItem[];
};

export function SidebarNav({ items }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigasi utama" className="space-y-1">
      {items.map((item) => {
        const Icon = NAV_ICONS[item.id];
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
