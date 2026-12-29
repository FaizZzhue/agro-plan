"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { GROUP_ICONS, GROUP_META, NAV_ICONS } from "@/features/dashboard/nav-config";
import { cn } from "@/lib/utils";
import type { DashboardNavItem, NavGroupId } from "@/server/auth/roles";

type SidebarNavProps = { items: readonly DashboardNavItem[]; compact?: boolean; onExpandRequest?: () => void };

const isRouteActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SidebarNav({ items, compact = false, onExpandRequest }: SidebarNavProps) {
  const pathname = usePathname();
  const byId = new Map(items.map((item) => [item.id, item]));
  const groups = GROUP_META.map((meta) => ({
    ...meta,
    items: meta.itemIds.map((id) => byId.get(id)).filter((item): item is DashboardNavItem => item !== undefined),
  })).filter((group) => group.items.length > 0);

  const activeGroupId = groups.find((g) => g.items.some((i) => isRouteActive(pathname, i.href)))?.id ?? "main";
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({ [activeGroupId]: true });
  const toggleGroup = (id: NavGroupId) => setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <nav aria-label="Navigasi utama" className={cn("flex flex-col", compact ? "items-center gap-2" : "gap-1.5")}>
      {groups.map((group) => {
        const GroupIcon = GROUP_ICONS[group.id];
        const isGroupActive = group.items.some((item) => isRouteActive(pathname, item.href));

        if (group.items.length === 1) {
          const single = group.items[0]!;
          const Icon = NAV_ICONS[single.id];
          return (
            <Link key={group.id} href={single.href} title={single.label} aria-label={single.label}
              className={cn("flex items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", compact ? "h-10 w-10 justify-center" : "gap-2.5 px-3 py-2", isGroupActive ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground")}>
              <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              {!compact ? <span className="truncate">{single.label}</span> : null}
            </Link>
          );
        }

        if (compact) {
          return (
            <button key={group.id} type="button" title={group.label} aria-label={group.label}
              onClick={() => { setOpenGroups((prev) => ({ ...prev, [group.id]: true })); onExpandRequest?.(); }}
              className={cn("flex h-10 w-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isGroupActive ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground")}>
              <GroupIcon className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          );
        }

        const isOpen = openGroups[group.id] ?? isGroupActive;
        return (
          <div key={group.id} className="space-y-1">
            <button type="button" onClick={() => toggleGroup(group.id)} aria-expanded={isOpen}
              className={cn("flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isGroupActive ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground")}>
              <span className="flex items-center gap-2.5 truncate">
                <GroupIcon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span className="truncate">{group.label}</span>
              </span>
              {isOpen ? <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
            </button>
            {isOpen ? (
              <div className="ml-4 space-y-0.5 border-l border-border pl-2.5">
                {group.items.map((item) => {
                  const Icon = NAV_ICONS[item.id];
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link key={item.id} href={item.href}
                      className={cn("flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground")}>
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
