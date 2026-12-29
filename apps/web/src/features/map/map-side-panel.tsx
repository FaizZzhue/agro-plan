"use client";

import Link from "next/link";
import { CloudRain, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { EstateWeather, MapBlockFeature } from "@/server/services/map.service";

type MapSidePanelProps = { weather: EstateWeather | null; selected: MapBlockFeature | null };

export function MapSidePanel({ weather, selected }: MapSidePanelProps) {
  return (
    <div className="space-y-4">
      {weather ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <CloudRain className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Telemetri Iklim 7 Hari ke Depan</span>
            </CardTitle>
            <CardDescription>{weather.source}</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2 text-sm tabular-nums">
            <div><p className="text-xs text-muted-foreground">Suhu</p><p className="font-semibold">{weather.temperatureC} °C</p></div>
            <div><p className="text-xs text-muted-foreground">Curah Hujan</p><p className="font-semibold">{weather.rain7DayMm} mm</p></div>
            <div><p className="text-xs text-muted-foreground">Hari Hujan</p><p className="font-semibold">{weather.rainDaysNext7} hari</p></div>
          </CardContent>
        </Card>
      ) : null}

      {selected ? (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{selected.code}</span>
              </CardTitle>
              <Badge variant={selected.openAnomalyCount > 0 ? "destructive" : "secondary"}>
                {selected.openAnomalyCount > 0 ? `${selected.openAnomalyCount} Anomali OPEN` : "Data Bersih"}
              </Badge>
            </div>
            <CardDescription>{selected.name} · {selected.afdeling}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-muted/30 p-3 tabular-nums">
              <div><p className="text-xs text-muted-foreground">Luas Blok</p><p className="font-semibold">{selected.areaHa.toFixed(2)} ha</p></div>
              <div><p className="text-xs text-muted-foreground">Tahun Tanam</p><p className="font-semibold">{selected.plantingYear}</p></div>
              <div><p className="text-xs text-muted-foreground">Rata-rata ton/ha</p><p className="font-semibold">{selected.avgYieldPerHa.toFixed(2)} t/ha</p></div>
              <div><p className="text-xs text-muted-foreground">Prediksi ({selected.forecastPeriod ?? "-"})</p><p className="font-semibold">{selected.predictedTbsTon !== null ? `${selected.predictedTbsTon.toFixed(1)} ton` : "Belum ada"}</p></div>
            </div>
            {selected.requiredHarvesters !== null ? (
              <p className="text-xs text-muted-foreground">
                Estimasi operasional: <strong className="text-foreground">{selected.requiredHarvesters} pemanen (HK)</strong> &amp; <strong className="text-foreground">{selected.requiredTrucks} truk</strong>.
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2 pt-1">
              <Link href="/forecasts" className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90">Buka Prediksi &amp; SHAP</Link>
              <Link href="/operations" className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium text-foreground hover:bg-accent">Rencana Armada</Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card><CardContent className="py-6 text-sm text-muted-foreground">Klik salah satu poligon blok di peta untuk melihat detail agronomi dan prediksi.</CardContent></Card>
      )}
    </div>
  );
}
