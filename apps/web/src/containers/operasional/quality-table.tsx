import type { TbsQualityItem } from "@/types/public";

type QualityTableProps = { items: readonly TbsQualityItem[] };

export function QualityTable({ items }: QualityTableProps) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-white">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead className="border-b border-border bg-[#f7f6f2] text-xs font-semibold text-[#4a6157]">
          <tr>
            <th className="w-[28%] px-6 py-4">Parameter Operasional</th>
            <th className="w-[36%] px-6 py-4">Standar Pelaksanaan</th>
            <th className="w-[36%] px-6 py-4">Tujuan Mutu & Kinerja</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.map((item) => (
            <tr key={item.parameter} className="align-top">
              <td className="px-6 py-5 font-semibold text-[#132a1e]">{item.parameter}</td>
              <td className="px-6 py-5 leading-[1.65] text-[#354c41]">{item.target}</td>
              <td className="px-6 py-5 leading-[1.65] text-[#4a6157]">{item.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
