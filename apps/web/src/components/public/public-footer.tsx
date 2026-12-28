import Link from "next/link";
import { Mail, MapPin, Sprout } from "lucide-react";
import { COMPANY_PROFILE, SEGMENTED_CONTACTS } from "@/lib/company-profile";
import { CARD_NAV_CTA, CARD_NAV_GROUPS } from "@/lib/navigation";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#1d402f] bg-[#132a1e] text-[#dcebe5]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#c5e87d]">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-white">
                  {COMPANY_PROFILE.name}
                </p>
                <p className="text-xs text-[#a8c8bb]">
                  {COMPANY_PROFILE.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-[1.65] text-[#c3ddd2]">
              Pengelolaan perkebunan kelapa sawit dan pemasok TBS terencana
              dengan dukungan sistem analitik internal AgroPlan untuk menjaga
              ketepatan jadwal dan mutu kiriman ke PKS mitra.
            </p>

            <div className="mt-5 space-y-2.5 text-xs text-[#b8d4c8]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c5e87d]" />
                <span>{COMPANY_PROFILE.regionAddress}</span>
              </p>
              {SEGMENTED_CONTACTS.map((contact) => (
                <p key={contact.email} className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c5e87d]" />
                  <span>
                    <strong className="font-medium text-white">
                      {contact.unit}:
                    </strong>{" "}
                    {contact.email}
                  </span>
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {CARD_NAV_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#c5e87d]">
                  {group.label}
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[#dcebe5] transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-[1.65] text-[#b8d4c8]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="max-w-4xl">
              <strong className="font-semibold text-white">
                Catatan Transparansi Data & Disclaimer:
              </strong>{" "}
              {COMPANY_PROFILE.disclaimer} {COMPANY_PROFILE.contact.note}
            </p>
            <Link
              href={CARD_NAV_CTA.href}
              className="w-fit shrink-0 rounded-full bg-[#c5e87d] px-4 py-2 text-xs font-semibold text-[#132a1e] transition-colors hover:bg-[#d5f098]"
            >
              {CARD_NAV_CTA.label}
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-xs text-[#a8c8bb] sm:flex-row sm:items-center">
          <p>{COMPANY_PROFILE.copyright}</p>
          <p>{COMPANY_PROFILE.poweredByLabel}</p>
        </div>
      </div>
    </footer>
  );
}
