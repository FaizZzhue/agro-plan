"use client";

import { useCallback, useState } from "react";
import { Eye, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import { ForecastDetailPanel } from "@/features/forecasts/forecast-detail-panel";
import type { BlockOption, ForecastRow } from "@/features/forecasts/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPost } from "@/lib/api-client";

type ForecastPageData = { blocks: BlockOption[]; history: ForecastRow[] };

export function ForecastsManager() {
  const [selected, setSelected] = useState<ForecastRow | null>(null);
  const [mode, setMode] = useState<"single" | "batch">("single");
  const [blockId, setBlockId] = useState("");
  const [targetYear, setTargetYear] = useState("2026");
  const [targetMonth, setTargetMonth] = useState("1");
  const [generating, setGenerating] = useState(false);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const fetcher = useCallback(async () => {
    const [blocksRes, forecastRes] = await Promise.all([
      apiGet<BlockOption[]>("/api/blocks", "Gagal memuat daftar blok."),
      apiGet<ForecastRow[]>("/api/forecasts", "Gagal memuat riwayat prediksi."),
    ]);
    if (!forecastRes.ok) return forecastRes;
    return { ok: true as const, data: { blocks: blocksRes.ok ? blocksRes.data : [], history: forecastRes.data } };
  }, []);

  const { data, loading, error, setError, reload } = useApiQuery<ForecastPageData>(fetcher, { blocks: [], history: [] });
  const activeBlockId = blockId || data.blocks[0]?.id || "";
  const activeForecast = selected ?? data.history[0] ?? null;

  async function handleGenerate(event: React.FormEvent) {
    event.preventDefault();
    setGenerating(true); setError(null); setFallbackNotice(null);
    const result = await apiPost<{ forecasts: ForecastRow[]; meta: { degraded: boolean; fallbackCount: number } }>("/api/forecasts/generate", {
      mode, blockId: mode === "single" ? activeBlockId : undefined, targetYear: Number(targetYear), targetMonth: Number(targetMonth),
    }, "Gagal menjalankan prediksi TBS.");
    setGenerating(false);
    if (!result.ok) { setError(result.error); return; }
    if (result.data.meta.degraded) {
      setFallbackNotice(`Layanan ML sedang cold start/tidak aktif. Menampilkan ${result.data.meta.fallbackCount} prediksi tersimpan terakhir sebagai fallback.`);
    }
    if (result.data.forecasts[0]) setSelected(result.data.forecasts[0]);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Prediksi TBS & Explainable AI (SHAP)" description="Hasilkan estimasi produksi bulanan per blok lengkap dengan faktor pendorong/penahan non-teknis Bahasa Indonesia." onRefresh={() => void reload()} refreshLabel="Muat ulang riwayat prediksi" />
      <AlertBanner error={error} notice={fallbackNotice} />
      <Card>
        <CardHeader><CardTitle className="text-base">Jalankan Prediksi Baru</CardTitle><CardDescription>Pilih satu blok atau jalankan sekaligus untuk seluruh blok aktif.</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleGenerate(e)} className="grid gap-4 md:grid-cols-5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Mode Prediksi</label>
              <select value={mode} onChange={(e) => setMode(e.target.value as "single" | "batch")} className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground">
                <option value="single">Satu Blok</option><option value="batch">Batch Semua Blok Aktif</option>
              </select>
            </div>
            {mode === "single" ? (
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Blok Target</label>
                <select value={activeBlockId} onChange={(e) => setBlockId(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground">
                  {data.blocks.map((b) => <option key={b.id} value={b.id}>{b.code} — {b.name}</option>)}
                </select>
              </div>
            ) : <div className="flex items-end pb-2 text-xs text-muted-foreground">Menjalankan prediksi untuk {data.blocks.length} blok aktif.</div>}
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Tahun Target</label><Input type="number" min="2020" max="2040" value={targetYear} onChange={(e) => setTargetYear(e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Bulan Target (1-12)</label><Input type="number" min="1" max="12" value={targetMonth} onChange={(e) => setTargetMonth(e.target.value)} /></div>
            <div className="flex items-end"><Button type="submit" className="w-full" disabled={generating || data.blocks.length === 0}><Sparkles className="h-4 w-4" aria-hidden="true" /><span>{generating ? "Memproses..." : "Prediksi & SHAP"}</span></Button></div>
          </form>
        </CardContent>
      </Card>
      {activeForecast ? <ForecastDetailPanel selected={activeForecast} /> : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Periode</th><th className="px-4 py-3 text-center font-medium">Prediksi TBS</th><th className="px-4 py-3 text-center font-medium">Rentang 80%</th><th className="px-4 py-3 text-center font-medium">Pemanen / Truk</th><th className="px-4 py-3 text-center font-medium">Model</th><th className="px-4 py-3 text-center font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={7} message="Memuat riwayat prediksi..." /> : data.history.length === 0 ? <TableStateRow colSpan={7} message="Belum ada hasil prediksi tersimpan." /> : data.history.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.block.code}</td>
                <td className="px-4 py-3 text-center">{row.targetYear}-{String(row.targetMonth).padStart(2, "0")}</td>
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.predictedTbsTon.toFixed(2)} ton</td>
                <td className="px-4 py-3 text-center text-muted-foreground tabular-nums">{row.lowerBoundTon?.toFixed(1) ?? "-"}–{row.upperBoundTon?.toFixed(1) ?? "-"}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.requiredHarvesters} HK / {row.requiredTrucks} truk</td>
                <td className="px-4 py-3 text-center"><Badge variant="outline">{row.modelVersion.versionTag}</Badge></td>
                <td className="px-4 py-3 text-center">
                  <IconActionButton label={`Lihat penjelasan SHAP ${row.block.code}`} tone={activeForecast?.id === row.id ? "primary" : "default"} onClick={() => setSelected(row)}>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </IconActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
