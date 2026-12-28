"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { NavChildLink } from "@/types/navigation";

type DesktopNavPopoverProps = { links: readonly NavChildLink[]; isOpen: boolean; pathname: string; onClose: () => void };

export function DesktopNavPopover({ links, isOpen, pathname, onClose }: DesktopNavPopoverProps) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="menu"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute left-0 top-full mt-2 min-w-[210px] rounded-xl border border-black/10 bg-white p-1.5 text-[#132a1e] shadow-lg"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              role="menuitem"
              onClick={onClose}
              className={
                pathname === link.href
                  ? "block whitespace-nowrap rounded-lg bg-[#e9f4ee] px-3.5 py-2 text-sm font-semibold text-[#132a1e]"
                  : "block whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-[#132a1e] transition-colors hover:bg-[#f2f5ee]"
              }
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
