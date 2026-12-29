import type { EthicsRow } from "@/types/public";

type EthicsHairlineListProps = { rows: readonly EthicsRow[] };

export function EthicsHairlineList({ rows }: EthicsHairlineListProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div key={row.title} className="grid gap-3 px-2 py-6 transition-colors hover:bg-white lg:grid-cols-12 lg:items-baseline lg:px-4">
          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#132a1e] lg:col-span-4">{row.title}</h3>
          <p className="text-sm leading-[1.65] text-[#4a6157] lg:col-span-8 sm:text-base">{row.body}</p>
        </div>
      ))}
    </div>
  );
}
