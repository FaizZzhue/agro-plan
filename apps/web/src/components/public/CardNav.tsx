"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import type { CardNavGroup } from "@/lib/navigation";

export type CardNavLinkComponent = React.ComponentType<{
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}>;

export type CardNavProps = {
  items: readonly CardNavGroup[];
  logo: React.ReactNode;
  cta: { label: string; href: string };
  theme?: "adaptive" | "light" | "dark";
  surface?: "glass" | "solid";
  openOn?: "click" | "hover";
  cardEffect?: "rise" | "unfold";
  stagger?: number;
  linkComponent: CardNavLinkComponent;
  onLinkClick?: (href: string) => void;
  ariaLabel?: string;
};

export function CardNav({
  items,
  logo,
  cta,
  theme = "adaptive",
  surface = "glass",
  openOn = "click",
  cardEffect = "rise",
  stagger = 0.045,
  linkComponent: LinkComp,
  onLinkClick,
  ariaLabel = "Navigasi utama perusahaan",
}: CardNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const navRef = React.useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeGroupId, setActiveGroupId] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileExpandedId, setMobileExpandedId] = React.useState<string | null>(
    items[0]?.id ?? null
  );

  const isDropdownOpen = activeGroupId !== null;
  const isSolid =
    theme === "light" || scrolled || isDropdownOpen || mobileOpen;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveGroupId(null);
        setMobileOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveGroupId(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleNavigate(href: string) {
    setActiveGroupId(null);
    setMobileOpen(false);
    onLinkClick?.(href);
  }

  const headerTone = isSolid
    ? surface === "glass"
      ? "border-b border-border/80 bg-white/95 text-[#132a1e] backdrop-blur-md"
      : "border-b border-border bg-white text-[#132a1e]"
    : "border-b border-white/10 bg-transparent text-white";

  return (
    <header
      ref={navRef}
      onMouseLeave={openOn === "hover" ? () => setActiveGroupId(null) : undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <LinkComp
          href="/"
          onClick={() => handleNavigate("/")}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          {logo}
        </LinkComp>

        <nav aria-label={ariaLabel} className="hidden items-center gap-1 lg:flex">
          {items.map((group) => {
            const isActive = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-expanded={isActive}
                onMouseEnter={
                  openOn === "hover" ? () => setActiveGroupId(group.id) : undefined
                }
                onClick={() =>
                  setActiveGroupId((prev) => (prev === group.id ? null : group.id))
                }
                className={
                  isSolid
                    ? isActive
                      ? "inline-flex items-center gap-1.5 rounded-full bg-[#e9f4ee] px-3.5 py-2 text-sm font-semibold text-[#132a1e]"
                      : "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#4a6157] transition-colors hover:bg-muted hover:text-[#132a1e]"
                    : isActive
                      ? "inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-sm font-semibold text-[#c5e87d]"
                      : "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                }
              >
                <span>{group.label}</span>
                <ChevronDown
                  className={
                    isActive
                      ? "h-3.5 w-3.5 rotate-180 transition-transform duration-200"
                      : "h-3.5 w-3.5 transition-transform duration-200"
                  }
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LinkComp
            href={cta.href}
            onClick={() => handleNavigate(cta.href)}
            className={
              isSolid
                ? "rounded-full bg-[#132a1e] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1e4d36]"
                : "rounded-full bg-[#c5e87d] px-4 py-2 text-sm font-semibold text-[#132a1e] transition-colors hover:bg-[#d5f098]"
            }
          >
            {cta.label}
          </LinkComp>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className={
            isSolid
              ? "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-[#132a1e] lg:hidden"
              : "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 text-white lg:hidden"
          }
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isDropdownOpen ? (
          <motion.div
            key="cardnav-desktop-panel"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : cardEffect === "unfold"
                  ? { opacity: 0, scaleY: 0.94 }
                  : { opacity: 0, y: -10 }
            }
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="hidden border-t border-border bg-white/98 shadow-xl backdrop-blur-md lg:block"
          >
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-4 gap-4 px-4 py-5 sm:px-6 lg:px-8">
              {items.map((group, idx) => {
                const isSelected = activeGroupId === group.id;
                return (
                  <motion.div
                    key={group.id}
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: prefersReducedMotion ? 0 : idx * stagger,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      backgroundColor: group.bgColor,
                      color: group.textColor,
                    }}
                    className={
                      isSelected
                        ? "flex flex-col justify-between rounded-2xl p-5 ring-2 ring-[#132a1e]/30 transition-transform"
                        : "flex flex-col justify-between rounded-2xl p-5 opacity-90 transition-opacity hover:opacity-100"
                    }
                  >
                    <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                      {group.label}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <LinkComp
                            href={link.href}
                            onClick={() => handleNavigate(link.href)}
                            className="group flex items-start justify-between gap-2 rounded-lg py-0.5 transition-opacity hover:opacity-80"
                          >
                            <div>
                              <span className="block text-sm font-semibold leading-snug">
                                {link.label}
                              </span>
                              <span
                                style={{ color: group.mutedColor }}
                                className="mt-0.5 block text-[11px] leading-snug"
                              >
                                {link.description}
                              </span>
                            </div>
                            <ArrowUpRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </LinkComp>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="cardnav-mobile-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-h-[82vh] overflow-y-auto border-t border-border bg-white px-4 pb-5 pt-3 text-[#132a1e] lg:hidden"
          >
            <div className="space-y-2.5">
              {items.map((group) => {
                const expanded = mobileExpandedId === group.id;
                return (
                  <div
                    key={group.id}
                    style={{
                      backgroundColor: group.bgColor,
                      color: group.textColor,
                    }}
                    className="overflow-hidden rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedId(expanded ? null : group.id)
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                    >
                      <span className="font-display text-base font-semibold">
                        {group.label}
                      </span>
                      <ChevronDown
                        className={
                          expanded
                            ? "h-4 w-4 rotate-180 transition-transform"
                            : "h-4 w-4 transition-transform"
                        }
                        aria-hidden="true"
                      />
                    </button>

                    {expanded ? (
                      <ul className="space-y-1.5 border-t border-black/10 px-4 pb-4 pt-2.5">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <LinkComp
                              href={link.href}
                              onClick={() => handleNavigate(link.href)}
                              className="flex items-center justify-between py-1.5 text-sm font-medium"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
                            </LinkComp>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <LinkComp
                href={cta.href}
                onClick={() => handleNavigate(cta.href)}
                className="block w-full rounded-full bg-[#132a1e] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1e4d36]"
              >
                {cta.label}
              </LinkComp>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
