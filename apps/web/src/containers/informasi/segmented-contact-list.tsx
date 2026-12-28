import { Clock, Mail, MapPin } from "lucide-react";
import type { SegmentedContact } from "@/types/public";

type SegmentedContactListProps = { contacts: readonly SegmentedContact[]; address: string; officeHours: string; note: string };

export function SegmentedContactList({ contacts, address, officeHours, note }: SegmentedContactListProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#132a1e]">Kontak tersegmen per divisi</h2>
        <p className="mt-2 text-sm leading-[1.65] text-[#4a6157]">Pilih alamat email sesuai topik agar komunikasi ditangani oleh unit kerja yang tepat.</p>
      </div>
      <div className="space-y-3">
        {contacts.map((item) => (
          <div key={item.email} className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm font-semibold text-[#132a1e]">{item.unit}</p>
            <p className="mt-1 flex items-center gap-2 text-xs font-medium text-[#1e4d36]"><Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span>{item.email}</span></p>
            <p className="mt-1.5 text-xs leading-[1.6] text-[#4a6157]">{item.scope}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2 rounded-2xl border border-dashed border-[#132a1e]/25 bg-white p-5 text-xs text-[#4a6157]">
        <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#132a1e]" /><span>{address}</span></p>
        <p className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-[#132a1e]" /><span>{officeHours}</span></p>
        <p className="pt-1 text-[11px]">{note}</p>
      </div>
    </div>
  );
}
