"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail, MapPin } from "lucide-react";
import type { HingeContactItem } from "@/constants/public-cards-original";

type HingeFoldCardProps = {
  contacts: readonly HingeContactItem[];
  address: string;
  officeHours: string;
  note: string;
};

export function HingeFoldCard({ contacts, address, officeHours, note }: HingeFoldCardProps) {
  const reduced = Boolean(useReducedMotion());
  const [unfolded, setUnfolded] = useState(true);

  return (
    <div className="space-y-4" style={{ perspective: "1200px" }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#132A1E]">Kontak tersegmen per divisi</h2>
          <p className="mt-1 text-xs text-[#4A6157]">Buka atau lipat panel untuk meninjau alamat surel resmi tiap unit.</p>
        </div>
        <button
          type="button"
          aria-expanded={unfolded}
          onClick={() => setUnfolded((p) => !p)}
          className="rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#132A1E] hover:bg-[#132A1E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D36]"
        >
          {unfolded ? "Lipat Panel" : "Buka Panel"}
        </button>
      </div>

      {/* Panel 1 (Anchored Base Cover) */}
      <div className="rounded-3xl bg-[#132A1E] p-6 text-white shadow-md">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C6EE74]">Kantor Operasional Kebun</p>
        <p className="mt-2 flex items-start gap-2 text-sm leading-[1.6] text-[#dcebe5]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6EE74]" aria-hidden="true" />
          <span>{address}</span>
        </p>
        <p className="mt-2 text-xs text-[#a8c8bb]">{officeHours}</p>
      </div>

      {/* Panel 2 (Hinged Left-Origin Leaf with Fold Shadow) */}
      <motion.div
        initial={false}
        animate={reduced ? { opacity: unfolded ? 1 : 0.45 } : { rotateY: unfolded ? 0 : -28, opacity: unfolded ? 1 : 0.55 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        style={{ transformOrigin: "left center" }}
        className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-md"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent transition-opacity duration-300 ${unfolded ? "opacity-20" : "opacity-60"}`}
        />
        <div className="divide-y divide-border">
          {contacts.map((c) => (
            <div key={c.email} className="py-3.5 first:pt-0 last:pb-0">
              <p className="text-xs font-semibold text-[#1E4D36]">{c.unit}</p>
              <p className="mt-1 flex items-center gap-2 font-mono text-xs font-semibold text-[#132A1E] break-all">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#1E4D36]" aria-hidden="true" />
                <span>{c.email}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A6157]">{c.scope}</p>
              <p className="mt-0.5 text-[11px] text-[#5c7268]">{c.responseWindow}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 border-t border-border pt-3 text-[11px] leading-[1.6] text-[#4A6157]">{note}</p>
      </motion.div>
    </div>
  );
}
