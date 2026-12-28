"use client";

import { useCallback, useState } from "react";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { ProductionInputCard } from "@/features/production/production-input-card";
import type { ImportSummary, ManualProductionForm, ProductionRow } from "@/features/production/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPost, apiRequest } from "@/lib/api-client";

export function ProductionManager({ canWrite }: { canWrite: boolean }) {
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [importSummary, setImportSummary] = useState<ImportSummary | null>(null);

  const fetcher = useCallback(() => apiGet<ProductionRow[]>("/api/production", "Gagal memuat catatan produksi."), []);
  const { data: records, loading, error, setError, reload } = useApiQuery<ProductionRow[]>(fetcher, []);

  async function handleManualSubmit(form: ManualProductionForm) {
    setSubmitting(true); setError(null); setNotice(null);
    const result = await apiPost<{ anomalyScan: { message: string } }>("/api/production", {
      blockCode: form.blockCode, year: Number(form.year), month: Number(form.month),
      harvestAreaHa: Number(form.harvestAreaHa), tbsTon: Number(form.tbsTon),
      rainfallMm: form.rainfallMm ? Number(form.rainfallMm) : null, fertilizerKg: form.fertilizerKg ? Number(form.fertilizerKg) : null,
    }, "Gagal menyimpan catatan produksi.");
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    setNotice(`Catatan produksi tersimpan. ${result.data.anomalyScan.message ?? ""}`);
    await reload();
  }

  async function handleCsvUpload(file: File) {
    setSubmitting(true); setError(null); setNotice(null);
    const formData = new FormData();
    formData.append("file", file);
    const result = await apiRequest<ImportSummary>("/api/production/import", { method: "POST", body: formData }, "Gagal mengimpor file CSV.");
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    setImportSummary(result.data);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Produksi Bulanan & Impor CSV"
        description="Catat produksi TBS per blok secara manual atau unggah CSV fleksibel dengan deteksi anomali otomatis."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang data produksi"
        actions={
          <a href="/api/production/template" className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent">
            <Download className="h-3.5 w-3.5" aria-hidden="true" /><span>Unduh Template CSV</span>
          </a>
        }
      />
      <AlertBanner error={error} notice={notice} />
      {canWrite ? <ProductionInputCard submitting={submitting} importSummary={importSummary} onManualSubmit={(f) => void handleManualSubmit(f)} onCsvUpload={(f) => void handleCsvUpload(f)} /> : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Periode</th><th className="px-4 py-3 text-center font-medium">Luas (ha)</th><th className="px-4 py-3 text-center font-medium">TBS (ton)</th><th className="px-4 py-3 text-center font-medium">Ton/Ha</th><th className="px-4 py-3 text-center font-medium">Sumber</th><th className="px-4 py-3 text-center font-medium">Status Anomali</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={7} message="Memuat data produksi..." /> : records.length === 0 ? <TableStateRow colSpan={7} message="Belum ada catatan produksi." /> : records.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.block.code}</td>
                <td className="px-4 py-3 text-center">{row.year}-{String(row.month).padStart(2, "0")}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.harvestAreaHa.toFixed(2)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.tbsTon.toFixed(2)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{(row.tbsTon / Math.max(row.harvestAreaHa, 0.01)).toFixed(2)}</td>
                <td className="px-4 py-3 text-center"><Badge variant="outline">{row.sourceType}</Badge></td>
                <td className="px-4 py-3 text-center">
                  {row.anomalyFlag ? <Badge variant={row.anomalyFlag.status === "OPEN" ? "destructive" : "secondary"}>{row.anomalyFlag.severity} · {row.anomalyFlag.status}</Badge> : <span className="text-xs text-muted-foreground">Normal</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
