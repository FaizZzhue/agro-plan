"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SHAP_BAR_COLORS, type ForecastRow } from "@/features/forecasts/types";

export function ForecastDetailPanel({ selected }: { selected: ForecastRow }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{selected.block.code} · {selected.targetYear}-{String(selected.targetMonth).padStart(2, "0")}</span>
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{selected.modelVersion.algorithm}</Badge>
              {selected.isFallback ? <Badge variant="destructive">Fallback Tersimpan</Badge> : null}
            </div>
          </div>
          <CardDescription>{selected.narrativeSummary}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-muted/30 p-4 text-sm tabular-nums sm:grid-cols-4">
            <div><p className="text-xs text-muted-foreground">Prediksi TBS</p><p className="text-lg font-semibold">{selected.predictedTbsTon.toFixed(2)} ton</p></div>
            <div><p className="text-xs text-muted-foreground">Rentang 80% (min–max)</p><p className="font-medium">{selected.lowerBoundTon?.toFixed(1) ?? "-"}–{selected.upperBoundTon?.toFixed(1) ?? "-"} ton</p></div>
            <div><p className="text-xs text-muted-foreground">Pemanen (HK)</p><p className="text-lg font-semibold">{selected.requiredHarvesters} orang</p></div>
            <div><p className="text-xs text-muted-foreground">Armada Truk</p><p className="text-lg font-semibold">{selected.requiredTrucks} unit ({selected.requiredTripsPerDay} rit/hr)</p></div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">Penjelasan Faktor Non-Teknis:</p>
            <ul className="space-y-1.5 text-sm">
              {selected.shapContributions.map((item) => (
                <li key={item.id ?? item.featureName} className="rounded-md border border-border px-3 py-2">
                  <span className="font-medium">{item.featureLabel}: </span>
                  <span className="text-muted-foreground">{item.plainExplanation}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Grafik Kontribusi SHAP (ton TBS)</CardTitle>
          <CardDescription>Hijau mendorong kenaikan prediksi; oranye menahan estimasi dibandingkan rata-rata dasar produksi blok.</CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          {selected.shapContributions.length === 0 ? (
            <p className="text-sm text-muted-foreground">Kontribusi SHAP tidak tersedia untuk catatan ini.</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={selected.shapContributions} layout="vertical" margin={{ top: 8, right: 24, left: 24, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" unit=" t" />
                <YAxis type="category" dataKey="featureLabel" width={150} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val: number) => [`${val >= 0 ? "+" : ""}${val.toFixed(2)} ton`, "Kontribusi SHAP"]} />
                <ReferenceLine x={0} stroke="#64748b" />
                <Bar dataKey="shapValue" radius={[4, 4, 4, 4]}>
                  {selected.shapContributions.map((entry) => (
                    <Cell key={entry.featureName} fill={entry.shapValue >= 0 ? SHAP_BAR_COLORS.positive : SHAP_BAR_COLORS.negative} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
