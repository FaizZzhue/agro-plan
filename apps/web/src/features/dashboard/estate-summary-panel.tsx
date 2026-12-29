"use client";

import { Activity, CloudRain, PanelLeftClose } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardData } from "@/features/dashboard/types";

type EstateSummaryPanelProps = { data: DashboardData; onCollapse: () => void };

export function EstateSummaryPanel({ data, onCollapse }: EstateSummaryPanelProps) {
  const { kpis } = data;
  const estateGrade = kpis.dataHealthPct >= 95 && (kpis.activeModel?.r2 ?? 0) >= 0.85 ? "AA+" : kpis.dataHealthPct >= 80 ? "A" : "B";

  return (
    <aside className="w-full shrink-0 space-y-4 xl:w-[276px]">
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h1 className="text-base font-semibold text-foreground">Kebun Sawit AgroPlan</h1>
              <p className="mt-0.5 text-xs text-muted-foreground">Total area terpantau di seluruh afdeling</p>
            </div>
            <Badge variant="secondary" className="font-semibold">{estateGrade}</Badge>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1 tabular-nums">
            <div><p className="text-base font-semibold text-foreground">{kpis.totalAreaHa} ha</p><p className="text-[11px] text-muted-foreground">Luas Terpantau</p></div>
            <div><p className="text-base font-semibold text-foreground">{kpis.estateAvgYieldPerHa.toFixed(2)}</p><p className="text-[11px] text-muted-foreground">Rata-rata (ton/ha)</p></div>
            <div><p className="text-base font-semibold text-foreground">{kpis.latestMonthActualTon} t</p><p className="text-[11px] text-muted-foreground">Produksi ({kpis.latestActualPeriod ?? "-"})</p></div>
            <div><p className="text-base font-semibold text-foreground">{kpis.nextMonthForecastTon} t</p><p className="text-[11px] text-muted-foreground">Prediksi ({kpis.nextForecastPeriod ?? "-"})</p></div>
          </div>
          <div className="space-y-1.5 border-t border-border pt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Kualitas Data Bersih</span>
              <span className="font-semibold text-primary tabular-nums">{kpis.dataHealthPct}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${kpis.dataHealthPct}%` }} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <div><p className="text-[11px] text-muted-foreground">Status Terkini</p><p className="text-sm font-semibold text-foreground">Model ML &amp; Operasional</p></div>
            <Badge variant={data.mlEngineStatus === "HEALTHY" ? "secondary" : "destructive"} className="gap-1 text-[10px]">
              <Activity className="h-3 w-3" aria-hidden="true" />{data.mlEngineStatus === "HEALTHY" ? "Sehat" : "Offline"}
            </Badge>
          </div>
          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex justify-between"><span className="text-muted-foreground">Model Aktif</span><span className="font-semibold text-foreground">{kpis.activeModel?.algorithm ?? "Belum ada"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Akurasi R²</span><span className="font-semibold text-foreground">{kpis.activeModel ? `${(kpis.activeModel.r2 * 100).toFixed(1)}%` : "-"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">RMSE Uji</span><span className="font-semibold text-foreground">{kpis.activeModel ? `${kpis.activeModel.rmse.toFixed(2)} ton` : "-"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Anomali OPEN</span><span className="font-semibold text-destructive">{kpis.openAnomalyCount} catatan</span></div>
          </div>
          <div className="rounded-xl bg-secondary/70 p-3 text-[11px] leading-relaxed text-secondary-foreground">
            Tinjau anomali terbuka sebelum melatih ulang model agar akurasi prediksi TBS dan penjelasan SHAP tetap terjaga.
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600"><CloudRain className="h-4 w-4" aria-hidden="true" /></span>
            <div><p className="text-[11px] text-muted-foreground">Cuaca Saat Ini</p><p className="text-sm font-semibold text-foreground">Pelalawan, Riau</p></div>
          </div>
          {data.weather ? (
            <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-3 text-xs tabular-nums">
              <div><p className="text-lg font-semibold text-primary">{data.weather.temperatureC} °C</p><p className="text-[11px] text-muted-foreground">Suhu Lapangan</p></div>
              <div><p className="text-lg font-semibold text-foreground">{data.weather.rain7DayMm} mm</p><p className="text-[11px] text-muted-foreground">Hujan 7 Hari ({data.weather.rainDaysNext7} hr)</p></div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Telemetri Open-Meteo tidak tersedia sementara.</p>
          )}
        </CardContent>
      </Card>

      <Button type="button" className="w-full rounded-xl" onClick={onCollapse}>
        <PanelLeftClose className="h-4 w-4" aria-hidden="true" /><span>Sembunyikan Panel</span>
      </Button>
    </aside>
  );
}
