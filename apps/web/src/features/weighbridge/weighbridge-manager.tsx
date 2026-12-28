"use client";

import { useCallback, useState } from "react";
import { CheckCircle2, Scale, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Stage1FormCard, Stage2FormCard } from "@/features/weighbridge/ticket-forms";
import { createDefaultStage1, generateTicketNumber, type OptionItem, type Stage1FormState, type WeighTicketRow } from "@/features/weighbridge/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

type WeighbridgeBundle = { tickets: WeighTicketRow[]; blocks: OptionItem[]; trucks: OptionItem[] };

export function WeighbridgeManager({ canRecord, canVerify }: { canRecord: boolean; canVerify: boolean }) {
  const [stage1, setStage1] = useState<Stage1FormState>(createDefaultStage1);
  const [taraTarget, setTaraTarget] = useState<WeighTicketRow | null>(null);
  const [taraKg, setTaraKg] = useState("3450");
  const [refaksiPct, setRefaksiPct] = useState("2");
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(async () => {
    const [tRes, bRes, mRes] = await Promise.all([
      apiGet<WeighTicketRow[]>("/api/weighbridge", "Gagal memuat tiket timbangan."),
      apiGet<Array<{ id: string; code: string; name: string }>>("/api/blocks"),
      apiGet<{ trucks: Array<{ id: string; plateNumber: string; driverName: string }> }>("/api/master-ops"),
    ]);
    if (!tRes.ok) return tRes;
    return {
      ok: true as const,
      data: {
        tickets: tRes.data,
        blocks: bRes.ok ? bRes.data.map((b) => ({ id: b.id, label: `${b.code} — ${b.name}` })) : [],
        trucks: mRes.ok ? mRes.data.trucks.map((t) => ({ id: t.id, label: `${t.plateNumber} (${t.driverName})` })) : [],
      },
    };
  }, []);

  const { data, loading, error, setError, reload } = useApiQuery<WeighbridgeBundle>(fetcher, { tickets: [], blocks: [], trucks: [] });
  const effectiveStage1: Stage1FormState = {
    ...stage1,
    blockId: stage1.blockId || data.blocks[0]?.id || "",
    truckId: stage1.truckId || data.trucks[0]?.id || "",
  };

  async function handleCreateStage1(event: React.FormEvent) {
    event.preventDefault();
    setError(null); setNotice(null);
    const res = await apiPost("/api/weighbridge", {
      ...effectiveStage1, brutoKg: Number(effectiveStage1.brutoKg), bunchCount: Number(effectiveStage1.bunchCount),
      tphEstimateKg: effectiveStage1.tphEstimateKg ? Number(effectiveStage1.tphEstimateKg) : null, restanKg: Number(effectiveStage1.restanKg || 0),
    }, "Gagal membuat tiket timbang.");
    if (!res.ok) { setError(res.error); return; }
    setNotice("Tiket Timbang 1 (Bruto) tersimpan dengan status MENUNGGU_TARA.");
    setStage1((prev) => ({ ...prev, ticketNumber: generateTicketNumber() }));
    await reload();
  }

  async function handleCompleteStage2(event: React.FormEvent) {
    event.preventDefault();
    if (!taraTarget) return;
    setError(null); setNotice(null);
    const res = await apiPatch<{ alertReasons: string[] }>(`/api/weighbridge/${taraTarget.id}`, { action: "COMPLETE_TARA", taraKg: Number(taraKg), refaksiPct: Number(refaksiPct) }, "Gagal menyelesaikan Timbang 2 (Tara).");
    if (!res.ok) { setError(res.error); return; }
    const alerts = res.data.alertReasons ?? [];
    setNotice(alerts.length > 0 ? `Timbang 2 selesai — PERLU_VERIFIKASI: ${alerts.join(" ")}` : "Timbang 2 selesai — tiket otomatis TERVERIFIKASI.");
    setTaraTarget(null);
    await reload();
  }

  async function handleVerify(id: string, status: "TERVERIFIKASI" | "DITOLAK") {
    setError(null); setNotice(null);
    const res = await apiPatch(`/api/weighbridge/${id}`, { action: "VERIFY", status }, "Gagal memperbarui status tiket.");
    if (!res.ok) { setError(res.error); return; }
    setNotice(`Tiket diperbarui menjadi ${status}.`);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Jembatan Timbang & SPB (2 Tahap)" description="Alur Timbang 1 (Bruto) → Timbang 2 (Tara & Refaksi) dengan deteksi otomatis selisih taksasi TPH & deviasi tara truk di sisi server." onRefresh={() => void reload()} refreshLabel="Muat ulang tiket timbangan" />
      <AlertBanner error={error} notice={notice} />
      {canRecord ? <Stage1FormCard stage1={effectiveStage1} blocks={data.blocks} trucks={data.trucks} onChange={setStage1} onSubmit={(e) => void handleCreateStage1(e)} /> : null}
      {taraTarget ? <Stage2FormCard target={taraTarget} taraKg={taraKg} refaksiPct={refaksiPct} onTaraChange={setTaraKg} onRefaksiChange={setRefaksiPct} onSubmit={(e) => void handleCompleteStage2(e)} onCancel={() => setTaraTarget(null)} /> : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-3 py-3 text-center font-medium">Tiket / SPB</th><th className="px-3 py-3 text-center font-medium">Blok / Truk</th><th className="px-3 py-3 text-center font-medium">Bruto / Tara (kg)</th><th className="px-3 py-3 text-center font-medium">Netto (kg)</th><th className="px-3 py-3 text-center font-medium">BJR (kg)</th><th className="px-3 py-3 text-center font-medium">Selisih TPH</th><th className="px-3 py-3 text-center font-medium">Status</th><th className="px-3 py-3 text-center font-medium">Aksi</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={8} message="Memuat tiket timbangan..." /> : data.tickets.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-3 py-3 text-center"><div className="font-medium">{row.ticketNumber}</div><div className="text-[11px] text-muted-foreground">{row.spbNumber ?? "-"}</div></td>
                <td className="px-3 py-3 text-center"><div className="font-medium">{row.block.code}</div><div className="text-[11px] text-muted-foreground">{row.truck.plateNumber}</div></td>
                <td className="px-3 py-3 text-center tabular-nums">{row.brutoKg.toFixed(0)} / {row.taraKg ? row.taraKg.toFixed(0) : "-"}</td>
                <td className="px-3 py-3 text-center font-semibold tabular-nums">{row.nettoKg ? row.nettoKg.toFixed(0) : "-"}</td>
                <td className="px-3 py-3 text-center tabular-nums">{row.bjrKg ? row.bjrKg.toFixed(2) : "-"}</td>
                <td className="px-3 py-3 text-center tabular-nums">{row.variancePct !== null ? `${row.variancePct >= 0 ? "+" : ""}${row.variancePct.toFixed(1)}%` : "-"}</td>
                <td className="px-3 py-3 text-center"><Badge variant={row.status === "TERVERIFIKASI" ? "secondary" : row.status === "PERLU_VERIFIKASI" || row.status === "DITOLAK" ? "destructive" : "outline"}>{row.status}</Badge></td>
                <td className="px-3 py-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1.5">
                    {canRecord && row.status === "MENUNGGU_TARA" ? <IconActionButton label={`Isi Tara tiket ${row.ticketNumber}`} tone="primary" onClick={() => { setTaraTarget(row); setTaraKg(String(row.truck.standardTareKg)); }}><Scale className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton> : null}
                    {canVerify && row.status === "PERLU_VERIFIKASI" ? (
                      <>
                        <IconActionButton label={`Verifikasi tiket ${row.ticketNumber}`} tone="primary" onClick={() => void handleVerify(row.id, "TERVERIFIKASI")}><CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton>
                        <IconActionButton label={`Tolak tiket ${row.ticketNumber}`} tone="danger" onClick={() => void handleVerify(row.id, "DITOLAK")}><XCircle className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton>
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
