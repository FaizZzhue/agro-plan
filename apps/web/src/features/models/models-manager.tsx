"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Cpu, Play, Power, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";

type ModelRow = {
  id: string;
  versionTag: string;
  algorithm: "RANDOM_FOREST" | "XGBOOST";
  trainStartPeriod: string;
  trainEndPeriod: string;
  testStartPeriod: string;
  testEndPeriod: string;
  trainRows: number;
  testRows: number;
  mae: number;
  rmse: number;
  mape: number;
  r2: number;
  isActive: boolean;
  trainedAt: string;
  trainedBy: { name: string; role: string };
};

type ModelsManagerProps = {
  canTrain: boolean;
  canActivate: boolean;
};

export function ModelsManager({ canTrain, canActivate }: ModelsManagerProps) {
  const [models, setModels] = useState<ModelRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [training, setTraining] = useState(false);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadModels = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/models");
      const json = (await res.json()) as {
        success: boolean;
        data?: ModelRow[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat daftar versi model.");
        return;
      }
      setModels(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadModels();
  }, [loadModels]);

  async function handleTrain() {
    setTraining(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/models/train", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trainRatio: 0.8 }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: { recommendedAlgorithm: string };
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Pelatihan model gagal dijalankan.");
        return;
      }
      setNotice(
        `Pelatihan selesai. Algoritma rekomendasi terbaik: ${json.data?.recommendedAlgorithm ?? "-"}.`,
      );
      await loadModels();
    } catch {
      setError("Layanan ML tidak merespons saat pelatihan.");
    } finally {
      setTraining(false);
    }
  }

  async function handleActivate(modelId: string) {
    setActivatingId(modelId);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/models/${modelId}/activate`, {
        method: "PATCH",
      });
      const json = (await res.json()) as {
        success: boolean;
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal mengaktifkan model.");
        return;
      }
      setNotice("Versi model aktif berhasil diperbarui.");
      await loadModels();
    } finally {
      setActivatingId(null);
    }
  }

  const activeModel = models.find((m) => m.isActive) ?? null;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Manajemen & Komparasi Model ML
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Perbandingan performa Random Forest vs XGBoost dengan pembagian
            kronologis penuh per bulan (tanpa kebocoran data masa depan).
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canTrain ? (
            <Button
              type="button"
              disabled={training}
              onClick={() => void handleTrain()}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                {training ? "Melatih RF & XGBoost..." : "Latih Ulang Model"}
              </span>
            </Button>
          ) : null}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadModels()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="rounded-md border border-primary/30 bg-secondary px-4 py-3 text-sm text-foreground">
          {notice}
        </div>
      ) : null}

      {activeModel ? (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Model Aktif: {activeModel.versionTag}</span>
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge>{activeModel.algorithm}</Badge>
                {activeModel.versionTag.includes("baseline") ? (
                  <Badge variant="outline">Simulasi Demo</Badge>
                ) : null}
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">R² (Akurasi Varian)</p>
              <p className="text-lg font-semibold">
                {(activeModel.r2 * 100).toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">RMSE</p>
              <p className="text-lg font-semibold">
                {activeModel.rmse.toFixed(3)} ton
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">MAE</p>
              <p className="text-lg font-semibold">
                {activeModel.mae.toFixed(3)} ton
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">MAPE</p>
              <p className="text-lg font-semibold">
                {activeModel.mape.toFixed(2)}%
              </p>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Versi</th>
              <th className="px-4 py-3 text-center font-medium">Algoritma</th>
              <th className="px-4 py-3 text-center font-medium">Periode Latih / Uji</th>
              <th className="px-4 py-3 text-center font-medium">MAE</th>
              <th className="px-4 py-3 text-center font-medium">RMSE</th>
              <th className="px-4 py-3 text-center font-medium">MAPE</th>
              <th className="px-4 py-3 text-center font-medium">R²</th>
              <th className="px-4 py-3 text-center font-medium">Status</th>
              {canActivate ? (
                <th className="px-4 py-3 text-center font-medium">Aksi</th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat riwayat model...
                </td>
              </tr>
            ) : models.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Belum ada versi model tersimpan. Klik &quot;Latih Ulang Model&quot;
                  setelah data produksi tersedia.
                </td>
              </tr>
            ) : (
              models.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center">
                    <div className="font-medium">{row.versionTag}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(row.trainedAt).toLocaleDateString("id-ID")}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="inline-flex flex-wrap justify-center gap-1">
                      <Badge variant="secondary">{row.algorithm}</Badge>
                      {row.versionTag.includes("baseline") ? (
                        <Badge variant="outline">Simulasi Demo</Badge>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-muted-foreground">
                    <div>
                      Latih: {row.trainStartPeriod} s.d. {row.trainEndPeriod} (
                      {row.trainRows})
                    </div>
                    <div>
                      Uji: {row.testStartPeriod} s.d. {row.testEndPeriod} (
                      {row.testRows})
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.mae.toFixed(3)}
                  </td>
                  <td className="px-4 py-3 text-center font-medium tabular-nums">
                    {row.rmse.toFixed(3)}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.mape.toFixed(2)}%
                  </td>
                  <td className="px-4 py-3 text-center font-medium tabular-nums">
                    {row.r2.toFixed(4)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.isActive ? (
                      <Badge variant="default" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Aktif
                      </Badge>
                    ) : (
                      <Badge variant="outline">Arsip</Badge>
                    )}
                  </td>
                  {canActivate ? (
                    <td className="px-4 py-3 text-center">
                      {!row.isActive ? (
                        <IconActionButton
                          label={`Aktifkan model ${row.versionTag}`}
                          tone="primary"
                          disabled={activatingId === row.id}
                          onClick={() => void handleActivate(row.id)}
                        >
                          <Power className="h-3.5 w-3.5" aria-hidden="true" />
                        </IconActionButton>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  ) : null}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
