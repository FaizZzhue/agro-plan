"use client";

import { useCallback, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertBanner, FeatureHeader } from "@/components/ui/feature-shell";
import { Input } from "@/components/ui/input";
import { ReconciliationTables } from "@/features/reconciliation/reconciliation-tables";
import type { ReconciliationData } from "@/features/reconciliation/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPost } from "@/lib/api-client";

export function ReconciliationManager({ canCommit }: { canCommit: boolean }) {
  const now = new Date();
  const [year, setYear] = useState(String(now.getFullYear()));
  const [month, setMonth] = useState(String(now.getMonth() + 1));
  const [committing, setCommitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(() => apiGet<ReconciliationData>(`/api/reconciliation?year=${year}&month=${month}`, "Gagal memuat pratinjau rekonsiliasi."), [year, month]);
  const { data, loading, error, setError, reload } = useApiQuery<ReconciliationData | null>(fetcher, null);

  async function handleCommit() {
    setCommitting(true); setError(null); setNotice(null);
    const res = await apiPost<{ committedBlocks: number; period: string }>("/api/reconciliation/commit", { year: Number(year), month: Number(month) }, "Gagal commit rekonsiliasi bulanan.");
    setCommitting(false);
    if (!res.ok) { setError(res.error); return; }
    setNotice(`Rekonsiliasi atomik selesai: ${res.data.committedBlocks ?? 0} blok berhasil di-upsert ke ProductionRecord (${res.data.period}).`);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Rekonsiliasi Bulanan, Restan & Antre PKS"
        description="Pantau restan TBS >24 jam, durasi antre truk di PKS, dan commit agregasi tiket TERVERIFIKASI ke ProductionRecord secara atomik."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang pratinjau rekonsiliasi"
        actions={
          <>
            <Input type="number" aria-label="Tahun rekonsiliasi" className="h-9 w-24" value={year} onChange={(e) => setYear(e.target.value)} />
            <Input type="number" min="1" max="12" aria-label="Bulan rekonsiliasi" className="h-9 w-20" value={month} onChange={(e) => setMonth(e.target.value)} />
            {canCommit ? (
              <Button type="button" disabled={committing} onClick={() => void handleCommit()}>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" /><span>{committing ? "Memproses..." : "Commit ke Produksi Bulanan"}</span>
              </Button>
            ) : null}
          </>
        }
      />
      <AlertBanner error={error} notice={notice} />
      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader className="pb-2"><CardDescription>Restan TBS &gt;24 Jam</CardDescription><CardTitle className="flex items-center gap-2 text-2xl tabular-nums"><AlertTriangle className="h-5 w-5 text-destructive" aria-hidden="true" /><span>{data?.restanOver24h.length ?? 0} tiket</span></CardTitle></CardHeader></Card>
        <Card><CardHeader className="pb-2"><CardDescription>Rata-rata Waktu Tunggu PKS</CardDescription><CardTitle className="flex items-center gap-2 text-2xl tabular-nums"><Clock className="h-5 w-5 text-primary" aria-hidden="true" /><span>{data?.millQueue.avgWaitMinutes ?? 0} menit</span></CardTitle></CardHeader></Card>
        <Card><CardHeader className="pb-2"><CardDescription>Blok Siap Rekonsiliasi ({data?.period ?? "-"})</CardDescription><CardTitle className="text-2xl tabular-nums">{data?.blockSummaries.length ?? 0} blok</CardTitle></CardHeader></Card>
      </div>
      <ReconciliationTables data={data} loading={loading} />
    </section>
  );
}
