"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, Sparkles, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type BlockOption = {
  id: string;
  code: string;
  name: string;
};

type ShapItem = {
  id: string;
  featureName: string;
  featureLabel: string;
  featureValue: string;
  shapValue: number;
  impactDirection: "POSITIVE" | "NEGATIVE" | "NEUTRAL";
  rank: number;
  plainExplanation: string;
};

type ForecastRow = {
  id: string;
  targetYear: number;
  targetMonth: number;
  predictedTbsTon: number;
  lowerBoundTon: number | null;
  upperBoundTon: number | null;
  requiredHarvesters: number;
  requiredTrucks: number;
  requiredTripsPerDay: number;
  narrativeSummary: string;
  isFallback: boolean;
  generatedAt: string;
  block: { id: string; code: string; name: string; afdeling: string };
  modelVersion: { versionTag: string; algorithm: string; r2: number; rmse: number };
  shapContributions: ShapItem[];
};

const POSITIVE_BAR_COLOR = "#1b5e3a";
const NEGATIVE_BAR_COLOR = "#c2410c";

export function ForecastsManager() {
  const [blocks, setBlocks] = useState<BlockOption[]>([]);
  const [history, setHistory] = useState<ForecastRow[]>([]);
  const [selected, setSelected] = useState<ForecastRow | null>(null);
  const [mode, setMode] = useState<"single" | "batch">("single");
  const [blockId, setBlockId] = useState("");
  const [targetYear, setTargetYear] = useState("2026");
  const [targetMonth, setTargetMonth] = useState("1");
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [blocksRes, forecastRes] = await Promise.all([
        fetch("/api/blocks"),
        fetch("/api/forecasts"),
      ]);
      const blocksJson = (await blocksRes.json()) as {
        success: boolean;
        data?: BlockOption[];
      };
      const forecastJson = (await forecastRes.json()) as {
        success: boolean;
        data?: ForecastRow[];
        error?: { message: string };
      };
      if (blocksJson.success && blocksJson.data) {
        setBlocks(blocksJson.data);
        if (!blockId && blocksJson.data[0]) {
          setBlockId(blocksJson.data[0].id);
        }
      }
      if (forecastJson.success && forecastJson.data) {
        setHistory(forecastJson.data);
        setSelected((prev) => prev ?? forecastJson.data?.[0] ?? null);
      } else if (!forecastRes.ok) {
        setError(forecastJson.error?.message ?? "Gagal memuat riwayat prediksi.");
      }
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [blockId]);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  async function handleGenerate(event: React.FormEvent) {
    event.preventDefault();
    setGenerating(true);
    setError(null);
    setFallbackNotice(null);
    try {
      const res = await fetch("/api/forecasts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          blockId: mode === "single" ? blockId : undefined,
          targetYear: Number(targetYear),
          targetMonth: Number(targetMonth),
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: {
          forecasts: ForecastRow[];
          meta: { degraded: boolean; fallbackCount: number };
        };
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal menjalankan prediksi TBS.");
        return;
      }
      if (json.data.meta.degraded) {
        setFallbackNotice(
          `Layanan ML sedang cold start/tidak aktif. Menampilkan ${json.data.meta.fallbackCount} prediksi tersimpan terakhir sebagai fallback.`,
        );
      }
      if (json.data.forecasts[0]) {
        setSelected(json.data.forecasts[0]);
      }
      await loadInitial();
    } catch {
      setError("Gagal menghubungi server saat menjalankan prediksi.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Prediksi TBS & Explainable AI (SHAP)
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Hasilkan estimasi produksi bulanan per blok lengkap dengan faktor
          pendorong/penahan non-teknis Bahasa Indonesia.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {fallbackNotice ? (
        <div className="rounded-md border border-border bg-secondary px-4 py-3 text-sm text-foreground">
          {fallbackNotice}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Jalankan Prediksi Baru</CardTitle>
          <CardDescription>
            Pilih satu blok atau jalankan sekaligus untuk seluruh blok aktif.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleGenerate}
            className="grid gap-4 md:grid-cols-5"
          >
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Mode Prediksi
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as "single" | "batch")}
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground"
              >
                <option value="single">Satu Blok</option>
                <option value="batch">Batch Semua Blok Aktif</option>
              </select>
            </div>

            {mode === "single" ? (
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Blok Target
                </label>
                <select
                  value={blockId}
                  onChange={(e) => setBlockId(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground"
                >
                  {blocks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.code} — {b.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-end pb-2 text-xs text-muted-foreground">
                Menjalankan prediksi untuk {blocks.length} blok aktif.
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Tahun Target
              </label>
              <Input
                type="number"
                min="2020"
                max="2040"
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Bulan Target (1-12)
              </label>
              <Input
                type="number"
                min="1"
                max="12"
                value={targetMonth}
                onChange={(e) => setTargetMonth(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <Button
                type="submit"
                className="w-full"
                disabled={generating || blocks.length === 0}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{generating ? "Memproses..." : "Prediksi & SHAP"}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {selected ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>
                    {selected.block.code} · {selected.targetYear}-
                    {String(selected.targetMonth).padStart(2, "0")}
                  </span>
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {selected.modelVersion.algorithm}
                  </Badge>
                  {selected.isFallback ? (
                    <Badge variant="destructive">Fallback Tersimpan</Badge>
                  ) : null}
                </div>
              </div>
              <CardDescription>{selected.narrativeSummary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-muted/30 p-4 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-muted-foreground">Prediksi TBS</p>
                  <p className="text-lg font-semibold">
                    {selected.predictedTbsTon.toFixed(2)} ton
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Rentang 80% (min–max)
                  </p>
                  <p className="font-medium">
                    {selected.lowerBoundTon?.toFixed(1) ?? "-"}–
                    {selected.upperBoundTon?.toFixed(1) ?? "-"} ton
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pemanen (HK)</p>
                  <p className="text-lg font-semibold">
                    {selected.requiredHarvesters} orang
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Armada Truk</p>
                  <p className="text-lg font-semibold">
                    {selected.requiredTrucks} unit ({selected.requiredTripsPerDay}{" "}
                    rit/hr)
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  Penjelasan Faktor Non-Teknis:
                </p>
                <ul className="space-y-1.5 text-sm">
                  {selected.shapContributions.map((item) => (
                    <li
                      key={item.id ?? item.featureName}
                      className="rounded-md border border-border px-3 py-2"
                    >
                      <span className="font-medium">{item.featureLabel}: </span>
                      <span className="text-muted-foreground">
                        {item.plainExplanation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Grafik Kontribusi SHAP (ton TBS)
              </CardTitle>
              <CardDescription>
                Hijau mendorong kenaikan prediksi; oranye menahan estimasi
                dibandingkan rata-rata dasar produksi blok.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              {selected.shapContributions.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Kontribusi SHAP tidak tersedia untuk catatan ini.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={selected.shapContributions}
                    layout="vertical"
                    margin={{ top: 8, right: 24, left: 24, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" unit=" t" />
                    <YAxis
                      type="category"
                      dataKey="featureLabel"
                      width={150}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                      formatter={(val: number) => [
                        `${val >= 0 ? "+" : ""}${val.toFixed(2)} ton`,
                        "Kontribusi SHAP",
                      ]}
                    />
                    <ReferenceLine x={0} stroke="#64748b" />
                    <Bar dataKey="shapValue" radius={[4, 4, 4, 4]}>
                      {selected.shapContributions.map((entry) => (
                        <Cell
                          key={entry.featureName}
                          fill={
                            entry.shapValue >= 0
                              ? POSITIVE_BAR_COLOR
                              : NEGATIVE_BAR_COLOR
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th>
              <th className="px-4 py-3 text-center font-medium">Periode</th>
              <th className="px-4 py-3 text-center font-medium">Prediksi TBS</th>
              <th className="px-4 py-3 text-center font-medium">Rentang 80%</th>
              <th className="px-4 py-3 text-center font-medium">Pemanen / Truk</th>
              <th className="px-4 py-3 text-center font-medium">Model</th>
              <th className="px-4 py-3 text-center font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat riwayat prediksi...
                </td>
              </tr>
            ) : history.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Belum ada hasil prediksi tersimpan.
                </td>
              </tr>
            ) : (
              history.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center font-medium">
                    {row.block.code}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.targetYear}-{String(row.targetMonth).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-3 text-center font-medium tabular-nums">
                    {row.predictedTbsTon.toFixed(2)} ton
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground tabular-nums">
                    {row.lowerBoundTon?.toFixed(1) ?? "-"}–
                    {row.upperBoundTon?.toFixed(1) ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.requiredHarvesters} HK / {row.requiredTrucks} truk
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline">
                      {row.modelVersion.versionTag}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <IconActionButton
                      label={`Lihat penjelasan SHAP ${row.block.code}`}
                      tone={selected?.id === row.id ? "primary" : "default"}
                      onClick={() => setSelected(row)}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    </IconActionButton>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
