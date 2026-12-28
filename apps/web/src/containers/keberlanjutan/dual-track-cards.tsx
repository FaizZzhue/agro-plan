import { Check } from "lucide-react";
import type { DualTrackColumn } from "@/types/public";

type DualTrackCardsProps = { plasma: DualTrackColumn; swadaya: DualTrackColumn };

export function DualTrackCards({ plasma, swadaya }: DualTrackCardsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="rounded-3xl bg-[#132a1e] p-7 text-white sm:p-8">
        <p className="text-xs font-semibold text-[#c5e87d]">{plasma.subtitle}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{plasma.title}</h3>
        <ul className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm leading-[1.65] text-[#dcebe5]">
          {plasma.points.map((point) => (
            <li key={point} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#c5e87d]" aria-hidden="true" /><span>{point}</span></li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-[#f2efe7] p-7 text-[#132a1e] sm:p-8">
        <p className="text-xs font-semibold text-[#1e4d36]">{swadaya.subtitle}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{swadaya.title}</h3>
        <ul className="mt-5 space-y-3 border-t border-[#132a1e]/15 pt-5 text-sm leading-[1.65] text-[#354c41]">
          {swadaya.points.map((point) => (
            <li key={point} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#1e4d36]" aria-hidden="true" /><span>{point}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
