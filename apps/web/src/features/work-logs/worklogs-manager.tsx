"use client";

import { useCallback, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { BatchWorklogForm } from "@/features/work-logs/batch-worklog-form";
import { createBatchRow, type BatchRow, type BlockCodeOption, type HarvesterOption, type WorkLogRow, type WorkLogsBundle } from "@/features/work-logs/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function WorkLogsManager({ canRecord, canVerify }: { canRecord: boolean; canVerify: boolean }) {
  const [workDate, setWorkDate] = useState(new Date().toISOString().slice(0, 10));
  const [blockId, setBlockId] = useState("");
  const [customRows, setCustomRows] = useState<BatchRow[] | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(async () => {
    const [lRes, bRes, mRes] = await Promise.all([
      apiGet<WorkLogRow[]>("/api/work-logs", "Gagal memuat log jam kerja pemanen."),
      apiGet<BlockCodeOption[]>("/api/blocks"),
      apiGet<{ harvesters: HarvesterOption[] }>("/api/master-ops"),
    ]);
    if (!lRes.ok) return lRes;
    return { ok: true as const, data: { logs: lRes.data, blocks: bRes.ok ? bRes.data : [], harvesters: mRes.ok ? mRes.data.harvesters : [] } };
  }, []);

  const { data, loading, error, setError, reload } = useApiQuery<WorkLogsBundle>(fetcher, { logs: [], blocks: [], harvesters: [] });
  const activeBlockId = blockId || data.blocks[0]?.id || "";
  const rows = customRows ?? (data.harvesters[0] ? [createBatchRow(data.harvesters[0].id)] : []);

  async function handleSaveBatch(event: React.FormEvent) {
    event.preventDefault();
    setError(null); setNotice(null);
    const res = await apiPost("/api/work-logs", {
      workDate, blockId: activeBlockId,
      entries: rows.map((r) => ({
        harvesterId: r.harvesterId, attendance: r.attendance, startTime: r.startTime, endTime: r.endTime,
        breakMinutes: Number(r.breakMinutes || 0), harvestedKg: Number(r.harvestedKg || 0), looseFruitKg: Number(r.looseFruitKg || 0),
      })),
    }, "Gagal menyimpan log kerja.");
    if (!res.ok) { setError(res.error); return; }
    setNotice("Log jam kerja tim pemanen tersimpan dan dihitung otomatis di server.");
    await reload();
  }

  async function handleVerify(id: string) {
    setError(null); setNotice(null);
    const res = await apiPatch(`/api/work-logs/${id}`, {}, "Gagal memverifikasi log kerja.");
    if (!res.ok) { setError(res.error); return; }
    setNotice("Log kerja berhasil diverifikasi.");
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Log Jam Kerja & Produktivitas Pemanen" description="Input absensi, jam kerja efektif, hasil panen, lebih basis, dan estimasi upah/premi ilustratif per tim pemanen." onRefresh={() => void reload()} refreshLabel="Muat ulang log jam kerja" />
      <AlertBanner error={error} notice={notice} />
      {canRecord ? <BatchWorklogForm workDate={workDate} blockId={activeBlockId} blocks={data.blocks} harvesters={data.harvesters} rows={rows} onWorkDateChange={setWorkDate} onBlockChange={setBlockId} onRowsChange={setCustomRows} onSubmit={(e) => void handleSaveBatch(e)} /> : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-3 py-3 text-center font-medium">Tanggal</th><th className="px-3 py-3 text-center font-medium">Blok</th><th className="px-3 py-3 text-center font-medium">Pemanen</th><th className="px-3 py-3 text-center font-medium">Absensi</th><th className="px-3 py-3 text-center font-medium">Jam Efektif</th><th className="px-3 py-3 text-center font-medium">Panen / Lebih Basis</th><th className="px-3 py-3 text-center font-medium">Kg / Jam</th><th className="px-3 py-3 text-center font-medium">Estimasi Upah</th><th className="px-3 py-3 text-center font-medium">Aksi</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={9} message="Memuat log jam kerja..." /> : data.logs.map((row) => {
              const kgPerHour = row.effectiveHours > 0 ? row.harvestedKg / row.effectiveHours : 0;
              return (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-3 py-3 text-center text-xs tabular-nums">{row.workDate.slice(0, 10)}</td>
                  <td className="px-3 py-3 text-center font-medium">{row.block.code}</td>
                  <td className="px-3 py-3 text-center">{row.harvester.name}</td>
                  <td className="px-3 py-3 text-center"><Badge variant={row.attendance === "HADIR" ? "secondary" : "outline"}>{row.attendance}</Badge></td>
                  <td className="px-3 py-3 text-center tabular-nums">{row.effectiveHours.toFixed(1)} jam</td>
                  <td className="px-3 py-3 text-center tabular-nums">{row.harvestedKg.toFixed(0)} kg (+{row.excessBasisKg.toFixed(0)})</td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums">{kgPerHour.toFixed(1)}</td>
                  <td className="px-3 py-3 text-center tabular-nums">Rp {Math.round(row.estimatedWageIdr).toLocaleString("id-ID")}</td>
                  <td className="px-3 py-3 text-center">
                    {row.isVerified ? <Badge variant="secondary">Terverifikasi</Badge> : canVerify ? <IconActionButton label={`Verifikasi log ${row.harvester.name}`} tone="primary" onClick={() => void handleVerify(row.id)}><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton> : <Badge variant="outline">Menunggu</Badge>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
