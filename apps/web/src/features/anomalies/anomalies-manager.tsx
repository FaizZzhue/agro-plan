"use client";

import { useCallback, useState } from "react";
import { ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertBanner, FeatureHeader, FilterPills } from "@/components/ui/feature-shell";
import { AnomalyCard } from "@/features/anomalies/anomaly-card";
import { ANOMALY_STATUS_OPTIONS, type AnomalyFlagRow, type AnomalyStatusFilter } from "@/features/anomalies/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function AnomaliesManager({ canReview }: { canReview: boolean }) {
  const [statusFilter, setStatusFilter] = useState<AnomalyStatusFilter>("ALL");
  const [scanning, setScanning] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(() => {
    const qs = statusFilter !== "ALL" ? `?status=${statusFilter}` : "";
    return apiGet<AnomalyFlagRow[]>(`/api/anomalies${qs}`, "Gagal memuat daftar anomali.");
  }, [statusFilter]);

  const { data: flags, loading, error, setError, reload } = useApiQuery<AnomalyFlagRow[]>(fetcher, []);

  async function handleRunScan() {
    setScanning(true);
    setError(null);
    setNotice(null);
    const result = await apiPost<{ message: string }>("/api/anomalies/detect", undefined, "Layanan ML tidak tersedia saat ini.");
    setScanning(false);
    if (!result.ok) { setError(result.error); return; }
    setNotice(result.data.message ?? "Pemindaian anomali selesai.");
    await reload();
  }

  async function handleReview(flagId: string, nextStatus: "CONFIRMED_VALID" | "REJECTED", reviewNote: string, correctedRaw: string) {
    setError(null);
    setNotice(null);
    const trimmed = correctedRaw.trim();
    const result = await apiPatch(`/api/anomalies/${flagId}/review`, {
      status: nextStatus,
      reviewNote: reviewNote.trim() || undefined,
      ...(trimmed ? { correctedTbsTon: Number(trimmed) } : {}),
    }, "Gagal menyimpan hasil tinjauan.");
    if (!result.ok) { setError(result.error); return; }
    setNotice(`Status anomali diperbarui menjadi ${nextStatus}.`);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Tinjauan Anomali Produksi"
        description="Catatan mencurigakan dari Isolation Forest ditandai untuk ditinjau manusia tanpa menghapus data secara otomatis."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang daftar anomali"
        actions={canReview ? (
          <Button type="button" disabled={scanning} onClick={() => void handleRunScan()}>
            <ScanSearch className="h-4 w-4" aria-hidden="true" />
            <span>{scanning ? "Memindai..." : "Pindai Anomali"}</span>
          </Button>
        ) : null}
      />
      <AlertBanner error={error} notice={notice} />
      <FilterPills options={ANOMALY_STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} />
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat daftar anomali...</p>
      ) : flags.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-sm text-muted-foreground">Tidak ada flag anomali untuk filter saat ini.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {flags.map((flag) => <AnomalyCard key={flag.id} flag={flag} canReview={canReview} onReview={(id, st, n, c) => void handleReview(id, st, n, c)} />)}
        </div>
      )}
    </section>
  );
}
