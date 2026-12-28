"use client";

import Link from "next/link";
import { Sprout } from "lucide-react";
import { CardNav } from "@/components/public/CardNav";
import { COMPANY_PROFILE } from "@/lib/company-profile";
import { CARD_NAV_CTA, CARD_NAV_GROUPS } from "@/lib/navigation";

export function PublicNavbar() {
  return (
    <CardNav
      items={CARD_NAV_GROUPS}
      cta={CARD_NAV_CTA}
      theme="adaptive"
      surface="glass"
      openOn="click"
      cardEffect="rise"
      stagger={0.045}
      linkComponent={Link}
      ariaLabel="Navigasi utama PT Bumi Sawit Mandiri"
      logo={
        <>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#132a1e] text-[#c5e87d]">
            <Sprout className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            {COMPANY_PROFILE.name}
          </span>
        </>
      }
    />
  );
}
