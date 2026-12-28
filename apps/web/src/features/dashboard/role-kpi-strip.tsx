"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import type { Role } from "@prisma/client";
import { Activity, ChevronRight, CloudRain, Cpu, FileSpreadsheet, ShieldCheck, TrendingUp, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DashboardMapCard } from "@/features/dashboard/dashboard-map-card";
import type { DashboardData } from "@/features/dashboard/types";

type MetricLinkCardProps = { icon: ReactNode; iconBg: string; label: string; value: string; subtext: string; href: string; linkLabel: string };

function MetricLinkCard({ icon, iconBg, label, value, subtext, href, linkLabel }: MetricLinkCardProps) {
  return (
    <Card className="flex flex-col justify-between">
      <CardContent className="space-y-2 p-4">
        <div className="flex items-center gap-2">
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconBg}`}>{icon}</span>
          <span className="text-xs font-semibold text-foreground">{label}</span>
        </div>
        <p className="text-lg font-semibold text-primary tabular-nums">{value}</p>
        <p className="text-[11px] text-muted-foreground">{subtext}</p>
      </CardContent>
      <Link href={href} className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50">
        <span>{linkLabel}</span>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
      </Link>
    </Card>
  );
}

export function RoleKpiStrip({ data, userRole }: { data: DashboardData; userRole: Role }) {
  const { kpis } = data;

  if (userRole === "PETUGAS_PENCATAT") {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricLinkCard icon={<FileSpreadsheet className="h-4 w-4" aria-hidden="true" />} iconBg="bg-primary/15 text-primary" label="Pencatatan Bulanan" value={`${kpis.latestMonthActualTon} ton`} subtext={`Periode terakhir (${kpis.latestActualPeriod ?? "-"})`} href="/production" linkLabel="Input Manual / Unggah CSV" />
        <MetricLinkCard icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />} iconBg="bg-destructive/15 text-destructive" label="Status Anomali Data" value={kpis.openAnomalyCount === 0 ? "Semua Bersih" : `${kpis.openAnomalyCount} Perlu Tinjau`} subtext={`${kpis.dataHealthPct}% catatan produksi lolos kewajaran`} href="/anomalies" linkLabel="Cek Status Anomali" />
        <MetricLinkCard icon={<Activity className="h-4 w-4" aria-hidden="true" />} iconBg="bg-emerald-500/15 text-emerald-600" label="Blok Aktif Terdaftar" value={`${kpis.activeBlockCount} Blok`} subtext={`Total ${kpis.totalAreaHa} ha siap dicatat`} href="/blocks" linkLabel="Lihat Kode Master Blok" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
        <MetricLinkCard icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />} iconBg="bg-primary/15 text-primary" label="Kesehatan Data Blok" value={kpis.openAnomalyCount === 0 ? "Kondisi Baik" : `${kpis.openAnomalyCount} Perlu Tinjau`} subtext={`${kpis.dataHealthPct}% catatan produksi lolos validasi`} href="/anomalies" linkLabel="Lihat Laporan Anomali" />
        <MetricLinkCard icon={<CloudRain className="h-4 w-4" aria-hidden="true" />} iconBg="bg-sky-500/15 text-sky-600" label="Integrasi Iklim" value={data.weather ? `${data.weather.temperatureC} °C` : "- °C"} subtext={data.weather ? `Curah hujan 7 hr: ${data.weather.rain7DayMm} mm` : "Prakiraan curah hujan lokal"} href="/map" linkLabel="Lihat Peta Satelit" />
        {userRole === "SUPERVISOR" ? (
          <MetricLinkCard icon={<TrendingUp className="h-4 w-4" aria-hidden="true" />} iconBg="bg-amber-500/15 text-amber-600" label="Prediksi Bulan Depan" value={`${kpis.nextMonthForecastTon} ton`} subtext={`Target ${kpis.nextForecastPeriod ?? "-"} beserta SHAP`} href="/forecasts" linkLabel="Buka Prediksi & SHAP" />
        ) : (
          <MetricLinkCard icon={<Cpu className="h-4 w-4" aria-hidden="true" />} iconBg="bg-amber-500/15 text-amber-600" label="Performa Model ML" value={kpis.activeModel ? `${(kpis.activeModel.r2 * 100).toFixed(1)}%` : "Belum Dilatih"} subtext={kpis.activeModel ? `${kpis.activeModel.algorithm} · RMSE ${kpis.activeModel.rmse.toFixed(2)} t` : "Latih RF vs XGBoost di Model ML"} href="/models" linkLabel="Lihat Komparasi Model" />
        )}
        <MetricLinkCard icon={<Truck className="h-4 w-4" aria-hidden="true" />} iconBg="bg-emerald-500/15 text-emerald-600" label="Ringkasan Armada" value={`${kpis.totalRequiredHarvesters} HK · ${kpis.totalRequiredTrucks} Truk`} subtext="Kebutuhan operasional bulan target" href="/operations" linkLabel="Lihat Rencana Panen" />
      </div>
      <div className="lg:col-span-6">
        <DashboardMapCard center={data.estateCenter} blocks={data.mapBlocks} nextForecastPeriod={kpis.nextForecastPeriod} totalAreaHa={kpis.totalAreaHa} />
      </div>
    </div>
  );
}
