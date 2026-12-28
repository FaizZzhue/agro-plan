"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, LogOut, Sprout } from "lucide-react";
import { logoutAction } from "@/features/auth/actions";
import { SidebarNav } from "@/features/dashboard/sidebar-nav";
import { cn } from "@/lib/utils";
import type { DashboardNavItem } from "@/server/auth/roles";

type CollapsibleSidebarProps = {
  items: readonly DashboardNavItem[];
};

export function CollapsibleSidebar({ items }: CollapsibleSidebarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      className={cn(
        "relative hidden shrink-0 border-r border-border bg-card py-4 transition-[width] duration-200 md:flex md:flex-col",
        expanded ? "w-60 px-3" : "w-[72px] items-center",
      )}
    >
      <div
        className={cn(
          "mb-6 flex items-center",
          expanded ? "justify-between px-1" : "flex-col gap-3",
        )}
      >
        <Link
          href="/dashboard"
          title="AgroPlan Dashboard"
          className="flex items-center gap-2.5"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          {expanded ? (
            <span className="text-base font-semibold tracking-tight text-foreground">
              AgroPlan
            </span>
          ) : null}
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          title={expanded ? "Tutup sidebar" : "Buka sidebar"}
          aria-label={expanded ? "Tutup sidebar" : "Buka sidebar"}
          aria-expanded={expanded}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {expanded ? (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className={cn("flex-1 overflow-y-auto", expanded ? "w-full" : "")}>
        <SidebarNav
          items={items}
          compact={!expanded}
          onExpandRequest={() => setExpanded(true)}
        />
      </div>

      <form action={logoutAction} className={cn("mt-4", expanded ? "w-full" : "")}>
        <button
          type="submit"
          title="Keluar"
          aria-label="Keluar"
          className={cn(
            "flex items-center rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            expanded
              ? "h-10 w-full gap-2.5 px-3"
              : "h-10 w-10 justify-center",
          )}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          {expanded ? <span>Keluar</span> : null}
        </button>
      </form>
    </aside>
  );
}
