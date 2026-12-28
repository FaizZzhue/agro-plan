"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarNav } from "@/features/dashboard/sidebar-nav";
import type { DashboardNavItem } from "@/server/auth/roles";

type MobileNavProps = {
  items: readonly DashboardNavItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </Button>

      {open ? (
        <div
          className="fixed inset-x-0 top-16 z-50 border-b border-border bg-card p-4 shadow-md"
          onClick={() => setOpen(false)}
        >
          <SidebarNav items={items} />
        </div>
      ) : null}
    </div>
  );
}
