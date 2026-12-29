"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import type { DashboardData } from "@/features/dashboard/types";

export function ProductionChartsRow({ data, onRefresh }: { data: DashboardData; onRefresh: () => void }) {
  const [chartTab, setChartTab] = useState<"ton" | "yield">("ton");
  const { kpis } = data;
  const topBlocks = data.mapBlocks.slice(0, 6);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-8">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
          <div>
            <CardTitle>Monitoring Produksi &amp; Proyeksi TBS</CardTitle>
            <div className="mt-2 flex gap-4 border-b border-border text-xs">
              <button type="button" onClick={() => setChartTab("ton")} className={`pb-2 font-medium transition-colors ${chartTab === "ton" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                Total Produksi &amp; Prediksi (ton)
              </button>
              <button type="button" onClick={() => setChartTab("yield")} className={`pb-2 font-medium transition-colors ${chartTab === "yield" ? "border-b-2 border-primary text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                Produktivitas Rata-rata (ton/ha)
              </button>
            </div>
          </div>
          <IconActionButton label="Muat ulang grafik dashboard" onClick={onRefresh}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </IconActionButton>
        </CardHeader>
        <CardContent className="h-72">
          {data.trendSeries.length === 0 ? (
            <p className="pt-8 text-center text-sm text-muted-foreground">Belum ada data tren produksi bulanan.</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trendSeries}>
                <defs>
                  <linearGradient id="agroTealFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14967f" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#14967f" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                <YAxis unit={chartTab === "ton" ? " t" : " t/ha"} />
                <Tooltip />
                {chartTab === "ton" ? (
                  <>
                    <Area type="monotone" dataKey="actualTon" name="Aktual (ton)" stroke="#14967f" strokeWidth={2.2} fill="url(#agroTealFill)" connectNulls />
                    <Area type="monotone" dataKey="forecastTon" name="Proyeksi (ton)" stroke="#f59e0b" strokeWidth={2} fillOpacity={0} strokeDasharray="5 5" connectNulls />
                  </>
                ) : (
                  <Area type="monotone" dataKey="actualYieldPerHa" name="Produktivitas (ton/ha)" stroke="#14967f" strokeWidth={2.2} fill="url(#agroTealFill)" connectNulls />
                )}
              </AreaChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card className="lg:col-span-4">
        <CardHeader className="pb-2"><CardTitle>Sebaran Produktivitas Blok</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topBlocks}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                <XAxis dataKey="code" tick={{ fontSize: 10 }} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="avgYieldPerHa" name="ton/ha" radius={[6, 6, 0, 0]}>
                  {topBlocks.map((entry) => (
                    <Cell key={entry.id} fill={entry.openAnomalyCount > 0 ? "#ef4444" : entry.belowEstateAverage ? "#f59e0b" : "#14967f"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 border-t border-border pt-3 text-xs tabular-nums">
            <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-[#14967f]" />Blok Optimal</span><span className="font-semibold text-foreground">{kpis.optimalBlockCount} blok</span></div>
            <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />Di Bawah Rata-rata</span><span className="font-semibold text-foreground">{kpis.belowAvgBlockCount} blok</span></div>
            <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />Memiliki Anomali OPEN</span><span className="font-semibold text-foreground">{kpis.anomalyBlockCount} blok</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
