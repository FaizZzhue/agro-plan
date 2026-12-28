"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Sprout, X } from "lucide-react";
import { DesktopNavPopover } from "@/components/layout/desktop-nav-popover";
import { MobileNavDrawer } from "@/components/layout/mobile-nav-drawer";
import { COMPANY_PROFILE } from "@/constants/company";
import { PUBLIC_NAV_CTA, PUBLIC_NAV_ITEMS } from "@/constants/navigation";
import { useOutsideEscape } from "@/hooks/use-outside-escape";
import { useScrolled } from "@/hooks/use-scrolled";

export function PublicNavbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(48);
  const navRef = React.useRef<HTMLElement | null>(null);
  const closeTimer = React.useRef<number | null>(null);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const closeAll = React.useCallback(() => { setOpenMenuId(null); setMobileOpen(false); }, []);
  useOutsideEscape(navRef, closeAll, openMenuId !== null || mobileOpen);
  React.useEffect(() => { closeAll(); }, [pathname, closeAll]);

  function openHover(id: string) {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    setOpenMenuId(id);
  }

  function scheduleClose() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenuId(null), 130);
  }

  const isSolid = scrolled || mobileOpen;

  return (
    <header ref={navRef} className={isSolid ? "fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-white/95 text-[#132a1e] backdrop-blur-md transition-colors duration-300" : "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-transparent text-white transition-colors duration-300"}>
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-85">
          <span className={isSolid ? "flex h-8 w-8 items-center justify-center rounded-lg bg-[#132a1e] text-[#c5e87d]" : "flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-[#c5e87d] backdrop-blur-sm"}><Sprout className="h-4 w-4" aria-hidden="true" /></span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">{COMPANY_PROFILE.name}</span>
        </Link>

        <nav aria-label="Navigasi utama perusahaan" className="hidden items-center gap-1 lg:flex">
          {PUBLIC_NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openMenuId === item.id;
            const linkCls = isSolid
              ? isActive ? "rounded-full bg-[#e9f4ee] px-3.5 py-2 text-sm font-semibold text-[#132a1e]" : "rounded-full px-3.5 py-2 text-sm font-medium text-[#4a6157] hover:bg-muted hover:text-[#132a1e]"
              : isActive ? "rounded-full bg-white/15 px-3.5 py-2 text-sm font-semibold text-[#c5e87d]" : "rounded-full px-3.5 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white";

            if (!hasChildren) return <Link key={item.id} href={item.href} className={linkCls}>{item.label}</Link>;

            return (
              <div key={item.id} onMouseEnter={() => openHover(item.id)} onMouseLeave={scheduleClose} className="relative flex items-center">
                <Link href={item.href} className={`inline-flex items-center gap-1 ${linkCls}`}>
                  <span>{item.label}</span>
                  <ChevronDown className={isOpen ? "h-3.5 w-3.5 rotate-180 transition-transform duration-150" : "h-3.5 w-3.5 transition-transform duration-150"} aria-hidden="true" />
                </Link>
                <DesktopNavPopover links={item.children ?? []} isOpen={isOpen} pathname={pathname} onClose={() => setOpenMenuId(null)} />
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link href={PUBLIC_NAV_CTA.href} className={isSolid ? "rounded-full bg-[#132a1e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e4d36]" : "rounded-full bg-[#c5e87d] px-4 py-2 text-sm font-semibold text-[#132a1e] hover:bg-[#d5f098]"}>{PUBLIC_NAV_CTA.label}</Link>
        </div>

        <button type="button" onClick={() => setMobileOpen((p) => !p)} aria-expanded={mobileOpen} aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"} className={isSolid ? "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-[#132a1e] lg:hidden" : "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 text-white lg:hidden"}>
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <MobileNavDrawer isOpen={mobileOpen} items={PUBLIC_NAV_ITEMS} cta={PUBLIC_NAV_CTA} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
