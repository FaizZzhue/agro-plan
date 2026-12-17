"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Activity, AlertTriangle, ArrowRight, RefreshCw } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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

type DashboardData = {
  kpis: {
    activeBlockCount: number;
    latestActualPeriod: string | null;
    latestMonthActualTon: number;
    nextForecastPeriod: string | null;
    nextMonthForecastTon: number;
    openAnomalyCount: number;
    activeModel: {
      versionTag: string;
      algorithm: string;
      r2: number;
      rmse: number;
      isDemoBaseline: boolean;
    } | null;
  };
  mlEngineStatus: "HEALTHY" | "COLD_START" | "UNAVAILABLE";
  trendSeries: Array<{
    period: string;
    actualTon: number | null;
    forecastTon: number | null;
  }>;
  topAndBottomBlocks: Array<{
    blockCode: string;
    yieldPerHa: number;
  }>;
  recentOpenAnomalies: Array<{
    id: string;
    severity: "LOW" | "MEDIUM" | "HIGH";
    reasonSummary: string;
    productionRecord: {
      year: number;
      month: number;
      block: { code: string; name: string };
    };
  }>;
};

type DashboardOverviewProps = {
  userName: string;
  roleLabel: string;
  forbiddenNotice: boolean;
};

const ML_STATUS_LABELS: Record<
  DashboardData["mlEngineStatus"],
  { label: string; variant: "default" | "secondary" | "destructive" }
> = {
  HEALTHY: { label: "Mesin ML: Sehat", variant: "default" },
  COLD_START: { label: "Mesin ML: Cold Start", variant: "secondary" },
  UNAVAILABLE: { label: "Mesin ML: Tidak Aktif", variant: "destructive" },
};

export function DashboardOverview({
  userName,
  roleLabel,
  forbiddenNotice,
}: DashboardOverviewProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      const json = (await res.json()) as {
        success: boolean;
        data?: DashboardData;
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat ringkasan dashboard.");
        return;
      }
      setData(json.data);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const mlBadge = data ? ML_STATUS_LABELS[data.mlEngineStatus] : null;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Dashboard AgroPlan — {userName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ringkasan operasional perkebunan untuk peran {roleLabel}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {mlBadge ? (
            <Badge variant={mlBadge.variant} className="gap-1.5">
              <Activity className="h-3 w-3" aria-hidden="true" />
              {mlBadge.label}
            </Badge>
          ) : null}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadDashboard()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {forbiddenNotice ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Anda dialihkan karena halaman sebelumnya tidak tersedia untuk peran
          akun Anda.
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {loading || !data ? (
        <p className="text-sm text-muted-foreground">
          Memuat KPI dan grafik perkebunan...
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Blok Aktif</CardDescription>
                <CardTitle className="text-2xl">
                  {data.kpis.activeBlockCount}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Produksi ({data.kpis.latestActualPeriod ?? "-"})
                </CardDescription>
                <CardTitle className="text-2xl">
                  {data.kpis.latestMonthActualTon.toFixed(1)} t
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>
                  Prediksi ({data.kpis.nextForecastPeriod ?? "-"})
                </CardDescription>
                <CardTitle className="text-2xl">
                  {data.kpis.nextMonthForecastTon.toFixed(1)} t
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Anomali Terbuka</CardDescription>
                <CardTitle className="text-2xl">
                  {data.kpis.openAnomalyCount}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-1">
                  <CardDescription>Akurasi Model</CardDescription>
                  {data.kpis.activeModel?.isDemoBaseline ? (
                    <Badge variant="outline">Simulasi Demo</Badge>
                  ) : null}
                </div>
                <CardTitle className="text-xl">
                  {data.kpis.activeModel
                    ? `R² ${data.kpis.activeModel.r2.toFixed(3)}`
                    : "Belum ada"}
                </CardTitle>
                {data.kpis.activeModel ? (
                  <p className="text-xs text-muted-foreground">
                    RMSE {data.kpis.activeModel.rmse.toFixed(2)} ton
                  </p>
                ) : null}
              </CardHeader>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Tren Produksi Historis vs Proyeksi (ton TBS)
                </CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                {data.trendSeries.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Belum ada data tren produksi bulanan.
                  </p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.trendSeries}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" tick={{ fontSize: 12 }} />
                      <YAxis unit=" t" />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="actualTon"
                        name="Aktual (ton)"
                        stroke="#1b5e3a"
                        strokeWidth={2}
                        connectNulls
                      />
                      <Line
                        type="monotone"
                        dataKey="forecastTon"
                        name="Proyeksi (ton)"
                        stroke="#c2410c"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        connectNulls
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Top & Bottom Produktivitas Blok (ton/ha)
                </CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                {data.topAndBottomBlocks.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Belum ada data produktivitas blok.
                  </p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.topAndBottomBlocks}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="blockCode" tick={{ fontSize: 12 }} />
                      <YAxis unit=" t/ha" />
                      <Tooltip />
                      <Bar
                        dataKey="yieldPerHa"
                        name="Rata-rata ton/ha"
                        fill="#1b5e3a"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle
                    className="h-4 w-4 text-destructive"
                    aria-hidden="true"
                  />
                  <span>Anomali Terbuka Terbaru</span>
                </CardTitle>
                <CardDescription>
                  Perlu tinjauan Supervisor atau Pengelola sebelum pelatihan
                  model berikutnya.
                </CardDescription>
              </div>
              <Link
                href="/anomalies"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>Buka Semua</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </CardHeader>
            <CardContent>
              {data.recentOpenAnomalies.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Tidak ada anomali terbuka saat ini.
                </p>
              ) : (
                <ul className="divide-y divide-border text-sm">
                  {data.recentOpenAnomalies.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-start justify-between gap-2 py-2.5"
                    >
                      <div>
                        <p className="font-medium">
                          {item.productionRecord.block.code} ·{" "}
                          {item.productionRecord.year}-
                          {String(item.productionRecord.month).padStart(2, "0")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.reasonSummary}
                        </p>
                      </div>
                      <Badge
                        variant={
                          item.severity === "HIGH" ? "destructive" : "secondary"
                        }
                      >
                        {item.severity}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </section>
  );
}
