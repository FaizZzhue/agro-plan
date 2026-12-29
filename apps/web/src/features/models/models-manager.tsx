"use client";

import { useCallback, useState } from "react";
import { CheckCircle2, Play, Power } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { ActiveModelCard } from "@/features/models/active-model-card";
import type { ModelRow } from "@/features/models/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function ModelsManager({ canTrain, canActivate }: { canTrain: boolean; canActivate: boolean }) {
  const [training, setTraining] = useState(false);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(() => apiGet<ModelRow[]>("/api/models", "Gagal memuat daftar versi model."), []);
  const { data: models, loading, error, setError, reload } = useApiQuery<ModelRow[]>(fetcher, []);

  async function handleTrain() {
    setTraining(true); setError(null); setNotice(null);
    const result = await apiPost<{ recommendedAlgorithm: string }>("/api/models/train", { trainRatio: 0.8 }, "Pelatihan model gagal dijalankan.");
    setTraining(false);
    if (!result.ok) { setError(result.error); return; }
    setNotice(`Pelatihan selesai. Algoritma rekomendasi terbaik: ${result.data.recommendedAlgorithm ?? "-"}.`);
    await reload();
  }

  async function handleActivate(modelId: string) {
    setActivatingId(modelId); setError(null); setNotice(null);
    const result = await apiPatch(`/api/models/${modelId}/activate`, {}, "Gagal mengaktifkan model.");
    setActivatingId(null);
    if (!result.ok) { setError(result.error); return; }
    setNotice("Versi model aktif berhasil diperbarui.");
    await reload();
  }

  const activeModel = models.find((m) => m.isActive) ?? null;

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Manajemen & Komparasi Model ML"
        description="Perbandingan performa Random Forest vs XGBoost dengan pembagian kronologis penuh per bulan (tanpa kebocoran data masa depan)."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang daftar model"
        actions={canTrain ? (
          <Button type="button" disabled={training} onClick={() => void handleTrain()}>
            <Play className="h-4 w-4" aria-hidden="true" /><span>{training ? "Melatih RF & XGBoost..." : "Latih Ulang Model"}</span>
          </Button>
        ) : null}
      />
      <AlertBanner error={error} notice={notice} />
      {activeModel ? <ActiveModelCard model={activeModel} /> : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Versi</th><th className="px-4 py-3 text-center font-medium">Algoritma</th><th className="px-4 py-3 text-center font-medium">Periode Latih / Uji</th><th className="px-4 py-3 text-center font-medium">MAE</th><th className="px-4 py-3 text-center font-medium">RMSE</th><th className="px-4 py-3 text-center font-medium">MAPE</th><th className="px-4 py-3 text-center font-medium">R²</th><th className="px-4 py-3 text-center font-medium">Status</th>
              {canActivate ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={9} message="Memuat riwayat model..." /> : models.length === 0 ? <TableStateRow colSpan={9} message='Belum ada versi model tersimpan. Klik "Latih Ulang Model" setelah data produksi tersedia.' /> : models.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center"><div className="font-medium">{row.versionTag}</div><div className="text-xs text-muted-foreground">{new Date(row.trainedAt).toLocaleDateString("id-ID")}</div></td>
                <td className="px-4 py-3 text-center"><div className="inline-flex flex-wrap justify-center gap-1"><Badge variant="secondary">{row.algorithm}</Badge>{row.versionTag.includes("baseline") ? <Badge variant="outline">Simulasi Demo</Badge> : null}</div></td>
                <td className="px-4 py-3 text-center text-xs text-muted-foreground"><div>Latih: {row.trainStartPeriod} s.d. {row.trainEndPeriod} ({row.trainRows})</div><div>Uji: {row.testStartPeriod} s.d. {row.testEndPeriod} ({row.testRows})</div></td>
                <td className="px-4 py-3 text-center tabular-nums">{row.mae.toFixed(3)}</td>
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.rmse.toFixed(3)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.mape.toFixed(2)}%</td>
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.r2.toFixed(4)}</td>
                <td className="px-4 py-3 text-center">{row.isActive ? <Badge variant="default" className="gap-1"><CheckCircle2 className="h-3 w-3" aria-hidden="true" />Aktif</Badge> : <Badge variant="outline">Arsip</Badge>}</td>
                {canActivate ? (
                  <td className="px-4 py-3 text-center">
                    {!row.isActive ? <IconActionButton label={`Aktifkan model ${row.versionTag}`} tone="primary" disabled={activatingId === row.id} onClick={() => void handleActivate(row.id)}><Power className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton> : <span className="text-xs text-muted-foreground">—</span>}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
