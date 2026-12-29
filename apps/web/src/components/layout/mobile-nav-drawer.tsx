"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { NavMenuItem } from "@/types/navigation";

type MobileNavDrawerProps = { isOpen: boolean; items: readonly NavMenuItem[]; cta: { label: string; href: string }; onClose: () => void };

export function MobileNavDrawer({ isOpen, items, cta, onClose }: MobileNavDrawerProps) {
  const reduced = useReducedMotion();
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="mobile-drawer"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="max-h-[82vh] overflow-y-auto border-t border-border bg-white px-4 pb-5 pt-3 text-[#132a1e] lg:hidden"
        >
          <div className="divide-y divide-border">
            {items.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const expanded = expandedId === item.id;
              return (
                <div key={item.id} className="py-1.5">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={onClose} className="flex-1 py-2 text-sm font-semibold text-[#132a1e]">{item.label}</Link>
                    {hasChildren ? (
                      <button type="button" onClick={() => setExpandedId(expanded ? null : item.id)} aria-expanded={expanded} aria-label={`Buka submenu ${item.label}`} className="p-2 text-[#4a6157]">
                        <ChevronDown className={expanded ? "h-4 w-4 rotate-180 transition-transform" : "h-4 w-4 transition-transform"} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                  {hasChildren && expanded ? (
                    <div className="space-y-1 pb-2 pl-3">
                      {item.children?.map((child) => (
                        <Link key={child.href} href={child.href} onClick={onClose} className="block rounded-lg px-2.5 py-1.5 text-sm text-[#354c41] hover:bg-[#f2f5ee]">{child.label}</Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <Link href={cta.href} onClick={onClose} className="block w-full rounded-full bg-[#132a1e] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1e4d36]">{cta.label}</Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
