"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Role } from "@prisma/client";
import {
  Activity,
  ChevronRight,
  CloudRain,
  Cpu,
  FileSpreadsheet,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DashboardMapCard } from "@/features/dashboard/dashboard-map-card";
import type {
  EstateWeather,
  MapBlockFeature,
} from "@/server/services/map.service";

type DashboardData = {
  dailyOps?: {
    waitingTaraCount: number;
    pendingVerifyTicketCount: number;
    restanOver24hCount: number;
    unverifiedWorkLogCount: number;
    reconciledTicketsThisMonth: number;
    avgMillWaitMinutes: number;
    avgHarvesterKgPerHour: number;
  };
  kpis: {
    activeBlockCount: number;
    totalAreaHa: number;
    estateAvgYieldPerHa: number;
    dataHealthPct: number;
    latestActualPeriod: string | null;
    latestMonthActualTon: number;
    nextForecastPeriod: string | null;
    nextMonthForecastTon: number;
    totalRequiredHarvesters: number;
    totalRequiredTrucks: number;
    openAnomalyCount: number;
    optimalBlockCount: number;
    belowAvgBlockCount: number;
    anomalyBlockCount: number;
    activeModel: {
      versionTag: string;
      algorithm: string;
      r2: number;
      rmse: number;
      isDemoBaseline: boolean;
    } | null;
  };
  mlEngineStatus: "HEALTHY" | "COLD_START" | "UNAVAILABLE";
  roleUserCounts?: Record<string, number>;
  weather: EstateWeather;
  estateCenter: [number, number];
  mapBlocks: MapBlockFeature[];
  trendSeries: Array<{
    period: string;
    actualTon: number | null;
    actualYieldPerHa: number | null;
    forecastTon: number | null;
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
  userRole: Role;
  roleLabel: string;
  forbiddenNotice: boolean;
};

const ROLE_WORKSPACES: readonly {
  role: Role;
  title: string;
  focus: string;
  modules: readonly string[];
  primaryHref: string;
}[] = [
  {
    role: "ADMIN",
    title: "Admin & Pengelola Kebun",
    focus:
      "Kontrol penuh sistem: manajemen pengguna, master blok, pelatihan & aktivasi model ML, analitik eksekutif, dan log audit.",
    modules: [
      "Ringkasan",
      "Peta Satelit",
      "Master Blok",
      "Produksi & CSV",
      "Deteksi Anomali",
      "Prediksi & SHAP",
      "Model ML",
      "Pemanen & Armada",
      "Pengguna & Audit",
    ],
    primaryHref: "/users",
  },
  {
    role: "SUPERVISOR",
    title: "Supervisor Lapangan",
    focus:
      "Validasi anomali pencatatan, pantauan peta blok, prediksi panen, produktivitas, dan kesiapan armada.",
    modules: [
      "Ringkasan",
      "Peta Satelit",
      "Deteksi Anomali",
      "Prediksi & SHAP",
      "Produktivitas & Akurasi",
      "Pemanen & Armada",
    ],
    primaryHref: "/anomalies",
  },
  {
    role: "PETUGAS_PENCATAT",
    title: "Petugas Pencatat",
    focus:
      "Input produksi TBS bulanan manual, unggah CSV fleksibel, lihat kode blok, dan cek status validasi.",
    modules: [
      "Ringkasan",
      "Master Blok (Lihat)",
      "Produksi & CSV",
      "Deteksi Anomali (Status)",
      "Pengaturan",
    ],
    primaryHref: "/production",
  },
];

export function DashboardOverview({
  userRole,
  forbiddenNotice,
}: DashboardOverviewProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [chartTab, setChartTab] = useState<"ton" | "yield">("ton");
  const [tableSearch, setTableSearch] = useState("");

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
      setError(
        "Tidak dapat terhubung ke server Next.js. Pastikan server aktif di localhost:3000.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const filteredBlocks = useMemo(() => {
    if (!data) return [];
    const q = tableSearch.trim().toLowerCase();
    if (!q) return data.mapBlocks;
    return data.mapBlocks.filter(
      (b) =>
        b.code.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.afdeling.toLowerCase().includes(q),
    );
  }, [data, tableSearch]);

  if (loading && !data) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        Memuat ringkasan operasional & citra satelit kebun...
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="space-y-4">
        <div
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 px-5 py-4 text-sm text-destructive"
        >
          {error}
        </div>
        <Button type="button" onClick={() => void loadDashboard()}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Coba Muat Ulang</span>
        </Button>
      </div>
    );
  }

  if (!data) return null;

  const { kpis } = data;
  const estateGrade =
    kpis.dataHealthPct >= 95 && (kpis.activeModel?.r2 ?? 0) >= 0.85
      ? "AA+"
      : kpis.dataHealthPct >= 80
        ? "A"
        : "B";

  return (
    <div className="space-y-4">
      {forbiddenNotice ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Anda dialihkan karena halaman sebelumnya tidak tersedia untuk peran
          akun Anda.
        </div>
      ) : null}

      <div className="flex flex-col gap-5 xl:flex-row">
        {/* Left Collapsible Estate Summary Column (HarvestIQ style) */}
        {!panelCollapsed ? (
          <aside className="w-full shrink-0 space-y-4 xl:w-[276px]">
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h1 className="text-base font-semibold text-foreground">
                      Kebun Sawit AgroPlan
                    </h1>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Total area terpantau di seluruh afdeling
                    </p>
                  </div>
                  <Badge variant="secondary" className="font-semibold">
                    {estateGrade}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <p className="text-base font-semibold tabular-nums text-foreground">
                      {kpis.totalAreaHa} ha
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Luas Terpantau
                    </p>
                  </div>
                  <div>
                    <p className="text-base font-semibold tabular-nums text-foreground">
                      {kpis.estateAvgYieldPerHa.toFixed(2)}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Rata-rata (ton/ha)
                    </p>
                  </div>
                  <div>
                    <p className="text-base font-semibold tabular-nums text-foreground">
                      {kpis.latestMonthActualTon} t
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Produksi ({kpis.latestActualPeriod ?? "-"})
                    </p>
                  </div>
                  <div>
                    <p className="text-base font-semibold tabular-nums text-foreground">
                      {kpis.nextMonthForecastTon} t
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Prediksi ({kpis.nextForecastPeriod ?? "-"})
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-border pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      Kualitas Data Bersih
                    </span>
                    <span className="font-semibold text-primary">
                      {kpis.dataHealthPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${kpis.dataHealthPct}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      Status Terkini
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      Model ML &amp; Operasional
                    </p>
                  </div>
                  <Badge
                    variant={
                      data.mlEngineStatus === "HEALTHY"
                        ? "secondary"
                        : "destructive"
                    }
                    className="gap-1 text-[10px]"
                  >
                    <Activity className="h-3 w-3" aria-hidden="true" />
                    {data.mlEngineStatus === "HEALTHY" ? "Sehat" : "Offline"}
                  </Badge>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Model Aktif</span>
                    <span className="font-semibold text-foreground">
                      {kpis.activeModel?.algorithm ?? "Belum ada"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Akurasi R²</span>
                    <span className="font-semibold text-foreground">
                      {kpis.activeModel
                        ? `${(kpis.activeModel.r2 * 100).toFixed(1)}%`
                        : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">RMSE Uji</span>
                    <span className="font-semibold text-foreground">
                      {kpis.activeModel
                        ? `${kpis.activeModel.rmse.toFixed(2)} ton`
                        : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Anomali OPEN</span>
                    <span className="font-semibold text-destructive">
                      {kpis.openAnomalyCount} catatan
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-secondary/70 p-3 text-[11px] leading-relaxed text-secondary-foreground">
                  Tinjau anomali terbuka sebelum melatih ulang model agar akurasi
                  prediksi TBS dan penjelasan SHAP tetap terjaga.
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600">
                    <CloudRain className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] text-muted-foreground">
                      Cuaca Saat Ini
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      Pelalawan, Riau
                    </p>
                  </div>
                </div>

                {data.weather ? (
                  <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-3 text-xs">
                    <div>
                      <p className="text-lg font-semibold text-primary">
                        {data.weather.temperatureC} °C
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Suhu Lapangan
                      </p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-foreground">
                        {data.weather.rain7DayMm} mm
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Hujan 7 Hari ({data.weather.rainDaysNext7} hr)
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Telemetri Open-Meteo tidak tersedia sementara.
                  </p>
                )}
              </CardContent>
            </Card>

            <Button
              type="button"
              className="w-full rounded-xl"
              onClick={() => setPanelCollapsed(true)}
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              <span>Sembunyikan Panel</span>
            </Button>
          </aside>
        ) : (
          <div className="shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-xl"
              onClick={() => setPanelCollapsed(false)}
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              <span>Panel Kebun</span>
            </Button>
          </div>
        )}

        {/* Right Main Bento Area */}
        <div className="min-w-0 flex-1 space-y-5">
          {/* Top Row: Role-tailored Status Cards + Live Satellite Map Card */}
          {userRole === "PETUGAS_PENCATAT" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="flex flex-col justify-between">
                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Pencatatan Bulanan
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-primary">
                    {kpis.latestMonthActualTon} ton
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Periode terakhir ({kpis.latestActualPeriod ?? "-"})
                  </p>
                </CardContent>
                <Link
                  href="/production"
                  className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                >
                  <span>Input Manual / Unggah CSV</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Card>

              <Card className="flex flex-col justify-between">
                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Status Anomali Data
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-primary">
                    {kpis.openAnomalyCount === 0
                      ? "Semua Bersih"
                      : `${kpis.openAnomalyCount} Perlu Tinjau`}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {kpis.dataHealthPct}% catatan produksi lolos kewajaran
                  </p>
                </CardContent>
                <Link
                  href="/anomalies"
                  className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                >
                  <span>Cek Status Anomali</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Card>

              <Card className="flex flex-col justify-between">
                <CardContent className="space-y-2 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
                      <Activity className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Blok Aktif Terdaftar
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-primary">
                    {kpis.activeBlockCount} Blok
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Total {kpis.totalAreaHa} ha siap dicatat
                  </p>
                </CardContent>
                <Link
                  href="/blocks"
                  className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                >
                  <span>Lihat Kode Master Blok</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              </Card>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <Card className="flex flex-col justify-between">
                  <CardContent className="space-y-2 p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        Kesehatan Data Blok
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-primary">
                      {kpis.openAnomalyCount === 0
                        ? "Kondisi Baik"
                        : `${kpis.openAnomalyCount} Perlu Tinjau`}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {kpis.dataHealthPct}% catatan produksi lolos validasi
                    </p>
                  </CardContent>
                  <Link
                    href="/anomalies"
                    className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                  >
                    <span>Lihat Laporan Anomali</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Card>

                <Card className="flex flex-col justify-between">
                  <CardContent className="space-y-2 p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600">
                        <CloudRain className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        Integrasi Iklim
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-primary">
                      {data.weather
                        ? `${data.weather.temperatureC} °C`
                        : "- °C"}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {data.weather
                        ? `Curah hujan 7 hr: ${data.weather.rain7DayMm} mm`
                        : "Prakiraan curah hujan lokal"}
                    </p>
                  </CardContent>
                  <Link
                    href="/map"
                    className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                  >
                    <span>Lihat Peta Satelit</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Card>

                {userRole === "SUPERVISOR" ? (
                  <Card className="flex flex-col justify-between">
                    <CardContent className="space-y-2 p-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600">
                          <TrendingUp className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-foreground">
                          Prediksi Bulan Depan
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-primary">
                        {kpis.nextMonthForecastTon} ton
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Target {kpis.nextForecastPeriod ?? "-"} beserta SHAP
                      </p>
                    </CardContent>
                    <Link
                      href="/forecasts"
                      className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                    >
                      <span>Buka Prediksi &amp; SHAP</span>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </Link>
                  </Card>
                ) : (
                  <Card className="flex flex-col justify-between">
                    <CardContent className="space-y-2 p-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600">
                          <Cpu className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-foreground">
                          Performa Model ML
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-primary">
                        {kpis.activeModel
                          ? `${(kpis.activeModel.r2 * 100).toFixed(1)}%`
                          : "Belum Dilatih"}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {kpis.activeModel
                          ? `${kpis.activeModel.algorithm} · RMSE ${kpis.activeModel.rmse.toFixed(2)} t`
                          : "Latih RF vs XGBoost di Model ML"}
                      </p>
                    </CardContent>
                    <Link
                      href="/models"
                      className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                    >
                      <span>Lihat Komparasi Model</span>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </Link>
                  </Card>
                )}

                <Card className="flex flex-col justify-between">
                  <CardContent className="space-y-2 p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
                        <Truck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        Ringkasan Armada
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-primary">
                      {kpis.totalRequiredHarvesters} HK ·{" "}
                      {kpis.totalRequiredTrucks} Truk
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Kebutuhan operasional bulan target
                    </p>
                  </CardContent>
                  <Link
                    href="/operations"
                    className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50"
                  >
                    <span>Lihat Rencana Panen</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </Link>
                </Card>
              </div>

              <div className="lg:col-span-6">
                <DashboardMapCard
                  center={data.estateCenter}
                  blocks={data.mapBlocks}
                  nextForecastPeriod={kpis.nextForecastPeriod}
                  totalAreaHa={kpis.totalAreaHa}
                />
              </div>
            </div>
          )}

          {/* Daily Weighbridge & WorkLog Operational Strip (Role-Specific) */}
          {data.dailyOps ? (
            <Card>
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
                <div>
                  <CardTitle>Operasional Harian: Timbang, Kerja &amp; Rekonsiliasi</CardTitle>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Status langsung siklus panen harian menuju rekonsiliasi bulanan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userRole === "PETUGAS_PENCATAT" || userRole === "ADMIN" ? (
                    <>
                      <Link
                        href="/weighbridge"
                        className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                      >
                        + Tiket Timbang
                      </Link>
                      <Link
                        href="/work-logs"
                        className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-secondary"
                      >
                        + Jam Kerja
                      </Link>
                    </>
                  ) : null}
                  {userRole !== "PETUGAS_PENCATAT" ? (
                    <Link
                      href="/reconciliation"
                      className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-secondary"
                    >
                      Buka Rekonsiliasi
                    </Link>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {userRole === "PETUGAS_PENCATAT" ? (
                  <>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Menunggu Tara</p>
                      <p className="mt-1 text-xl font-semibold text-primary">
                        {data.dailyOps.waitingTaraCount} tiket
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Log Kerja Belum Verifikasi</p>
                      <p className="mt-1 text-xl font-semibold text-foreground">
                        {data.dailyOps.unverifiedWorkLogCount} log
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Restan &gt;24 Jam</p>
                      <p className="mt-1 text-xl font-semibold text-destructive">
                        {data.dailyOps.restanOver24hCount} tiket
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Antre PKS Rata-rata</p>
                      <p className="mt-1 text-xl font-semibold text-foreground">
                        {data.dailyOps.avgMillWaitMinutes} mnt
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Antrean Verifikasi Tiket</p>
                      <p className="mt-1 text-xl font-semibold text-destructive">
                        {data.dailyOps.pendingVerifyTicketCount} tiket
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Produktivitas Aktual</p>
                      <p className="mt-1 text-xl font-semibold text-primary">
                        {data.dailyOps.avgHarvesterKgPerHour} kg/jam
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Restan &gt;24 Jam / Antre PKS</p>
                      <p className="mt-1 text-xl font-semibold text-foreground">
                        {data.dailyOps.restanOver24hCount} · {data.dailyOps.avgMillWaitMinutes} mnt
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                      <p className="text-[11px] text-muted-foreground">Rekonsiliasi Bulan Ini</p>
                      <p className="mt-1 text-xl font-semibold text-primary">
                        {data.dailyOps.reconciledTicketsThisMonth} tiket
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ) : null}

          {/* Admin-only 3-Role RBAC Workspace Overview */}
          {userRole === "ADMIN" || userRole === "PENGELOLA" ? (
            <Card>
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Ringkasan Akses &amp; Ruang Kerja 3 Peran (RBAC)</span>
                  </CardTitle>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Setiap peran hanya menerima halaman &amp; fitur sesuai tugas
                    operasionalnya di kebun.
                  </p>
                </div>
                <Link
                  href="/users"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-3 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  <span>Kelola Pengguna</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-3">
                {ROLE_WORKSPACES.map((item) => (
                  <div
                    key={item.role}
                    className="flex flex-col justify-between rounded-xl border border-border bg-background/60 p-3.5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">
                          {item.title}
                        </span>
                        <Badge variant="secondary" className="text-[10px]">
                          {data.roleUserCounts?.[item.role] ?? 0} akun
                        </Badge>
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {item.focus}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.modules.map((mod) => (
                          <Badge
                            key={mod}
                            variant="outline"
                            className="bg-card text-[10px] font-normal"
                          >
                            {mod}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Link
                      href={item.primaryHref}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                    >
                      <span>Buka Modul Utama</span>
                      <ChevronRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : null}

          {/* Middle Row: Layered Emerald Area Chart + Block Productivity Breakdown */}
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-8">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
                <div>
                  <CardTitle>Monitoring Produksi &amp; Proyeksi TBS</CardTitle>
                  <div className="mt-2 flex gap-4 border-b border-border text-xs">
                    <button
                      type="button"
                      onClick={() => setChartTab("ton")}
                      className={`pb-2 font-medium transition-colors ${
                        chartTab === "ton"
                          ? "border-b-2 border-primary text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Total Produksi &amp; Prediksi (ton)
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartTab("yield")}
                      className={`pb-2 font-medium transition-colors ${
                        chartTab === "yield"
                          ? "border-b-2 border-primary text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Produktivitas Rata-rata (ton/ha)
                    </button>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void loadDashboard()}
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </CardHeader>
              <CardContent className="h-72">
                {data.trendSeries.length === 0 ? (
                  <p className="pt-8 text-center text-sm text-muted-foreground">
                    Belum ada data tren produksi bulanan.
                  </p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.trendSeries}>
                      <defs>
                        <linearGradient
                          id="agroTealFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#14967f"
                            stopOpacity={0.38}
                          />
                          <stop
                            offset="95%"
                            stopColor="#14967f"
                            stopOpacity={0.04}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                      <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                      <YAxis unit={chartTab === "ton" ? " t" : " t/ha"} />
                      <Tooltip />
                      {chartTab === "ton" ? (
                        <>
                          <Area
                            type="monotone"
                            dataKey="actualTon"
                            name="Aktual (ton)"
                            stroke="#14967f"
                            strokeWidth={2.2}
                            fill="url(#agroTealFill)"
                            connectNulls
                          />
                          <Area
                            type="monotone"
                            dataKey="forecastTon"
                            name="Proyeksi (ton)"
                            stroke="#f59e0b"
                            strokeWidth={2}
                            fillOpacity={0}
                            strokeDasharray="5 5"
                            connectNulls
                          />
                        </>
                      ) : (
                        <Area
                          type="monotone"
                          dataKey="actualYieldPerHa"
                          name="Produktivitas (ton/ha)"
                          stroke="#14967f"
                          strokeWidth={2.2}
                          fill="url(#agroTealFill)"
                          connectNulls
                        />
                      )}
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="lg:col-span-4">
              <CardHeader className="pb-2">
                <CardTitle>Sebaran Produktivitas Blok</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.mapBlocks.slice(0, 6)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                      <XAxis dataKey="code" tick={{ fontSize: 10 }} />
                      <YAxis hide />
                      <Tooltip />
                      <Bar
                        dataKey="avgYieldPerHa"
                        name="ton/ha"
                        radius={[6, 6, 0, 0]}
                      >
                        {data.mapBlocks.slice(0, 6).map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={
                              entry.openAnomalyCount > 0
                                ? "#ef4444"
                                : entry.belowEstateAverage
                                  ? "#f59e0b"
                                  : "#14967f"
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2 border-t border-border pt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#14967f]" />
                      Blok Optimal
                    </span>
                    <span className="font-semibold text-foreground">
                      {kpis.optimalBlockCount} blok
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                      Di Bawah Rata-rata
                    </span>
                    <span className="font-semibold text-foreground">
                      {kpis.belowAvgBlockCount} blok
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                      Memiliki Anomali OPEN
                    </span>
                    <span className="font-semibold text-foreground">
                      {kpis.anomalyBlockCount} blok
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row: Crops List Data -> Daftar Blok & Status Produksi */}
          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
              <CardTitle>Daftar Blok &amp; Status Produksi</CardTitle>
              <div className="relative w-full max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Cari kode blok atau afdeling..."
                  className="h-9 rounded-xl pl-8 text-xs"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-center text-sm">
                  <thead className="border-y border-border bg-muted/40 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3 text-center font-medium">Blok</th>
                      <th className="px-5 py-3 text-center font-medium">Afdeling</th>
                      <th className="px-5 py-3 text-center font-medium">Jenis Tanah</th>
                      <th className="px-5 py-3 text-center font-medium">Luas (ha)</th>
                      <th className="px-5 py-3 text-center font-medium">
                        Produktivitas (t/ha)
                      </th>
                      <th className="px-5 py-3 text-center font-medium">Prediksi TBS</th>
                      <th className="px-5 py-3 text-center font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredBlocks.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-5 py-6 text-center text-sm text-muted-foreground"
                        >
                          Tidak ada blok yang cocok dengan pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredBlocks.map((block) => (
                        <tr key={block.id} className="hover:bg-muted/20">
                          <td className="px-5 py-3 text-center font-semibold text-foreground">
                            {block.code}
                          </td>
                          <td className="px-5 py-3 text-center text-muted-foreground">
                            {block.afdeling}
                          </td>
                          <td className="px-5 py-3 text-center text-muted-foreground">
                            {block.soilType ?? "-"}
                          </td>
                          <td className="px-5 py-3 text-center tabular-nums">
                            {block.areaHa.toFixed(2)}
                          </td>
                          <td className="px-5 py-3 text-center font-medium tabular-nums">
                            {block.avgYieldPerHa.toFixed(2)}
                          </td>
                          <td className="px-5 py-3 text-center tabular-nums">
                            {block.predictedTbsTon !== null
                              ? `${block.predictedTbsTon.toFixed(1)} t`
                              : "-"}
                          </td>
                          <td className="px-5 py-3 text-center">
                            {block.openAnomalyCount > 0 ? (
                              <Badge variant="destructive">
                                {block.openAnomalyCount} Anomali
                              </Badge>
                            ) : block.belowEstateAverage ? (
                              <Badge variant="outline">Perlu Telaah</Badge>
                            ) : (
                              <Badge variant="secondary">Optimal</Badge>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
