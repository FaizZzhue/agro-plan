"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CloudRain, Layers, MapPin, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  MapBaseLayer,
  MapColorMode,
} from "@/features/map/leaflet-canvas";
import type {
  EstateWeather,
  MapBlockFeature,
} from "@/server/services/map.service";

const LeafletCanvas = dynamic(
  () =>
    import("@/features/map/leaflet-canvas").then((mod) => mod.LeafletCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[460px] items-center justify-center rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">
        Memuat citra satelit Esri World Imagery...
      </div>
    ),
  },
);

type MapResponseData = {
  estateCenter: [number, number];
  estateAvgYieldPerHa: number;
  weather: EstateWeather;
  blocks: MapBlockFeature[];
};

export function PlantationMapView() {
  const [data, setData] = useState<MapResponseData | null>(null);
  const [selected, setSelected] = useState<MapBlockFeature | null>(null);
  const [baseLayer, setBaseLayer] = useState<MapBaseLayer>("satellite");
  const [colorMode, setColorMode] = useState<MapColorMode>("productivity");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMap = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/map");
      const json = (await res.json()) as {
        success: boolean;
        data?: MapResponseData;
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat data peta blok.");
        return;
      }
      setData(json.data);
      setSelected((prev) => prev ?? json.data?.blocks[0] ?? null);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMap();
  }, [loadMap]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Peta Satelit Blok Perkebunan
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pemetaan spasial blok kelapa sawit berbasis citra satelit Esri World
            Imagery dengan overlay produktivitas, anomali, dan prediksi TBS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={baseLayer === "satellite" ? "default" : "outline"}
            onClick={() => setBaseLayer("satellite")}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Satelit</span>
          </Button>
          <Button
            type="button"
            size="sm"
            variant={baseLayer === "street" ? "default" : "outline"}
            onClick={() => setBaseLayer("street")}
          >
            Peta Jalan
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => void loadMap()}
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={colorMode === "productivity" ? "default" : "outline"}
            onClick={() => setColorMode("productivity")}
          >
            Warna: Produktivitas (ton/ha)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={colorMode === "anomaly" ? "default" : "outline"}
            onClick={() => setColorMode("anomaly")}
          >
            Warna: Status Anomali
          </Button>
          <Button
            type="button"
            size="sm"
            variant={colorMode === "forecast" ? "default" : "outline"}
            onClick={() => setColorMode("forecast")}
          >
            Warna: Prediksi TBS
          </Button>
        </div>

        <Badge variant="outline">
          Koordinat Blok Simulasi — Pelalawan, Riau
        </Badge>
      </div>

      {loading || !data ? (
        <p className="text-sm text-muted-foreground">Memuat peta blok...</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeafletCanvas
              center={data.estateCenter}
              blocks={data.blocks}
              selectedId={selected?.id ?? null}
              baseLayer={baseLayer}
              colorMode={colorMode}
              onSelectBlock={setSelected}
            />
          </div>

          <div className="space-y-4">
            {data.weather ? (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <CloudRain
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>Telemetri Iklim 7 Hari ke Depan</span>
                  </CardTitle>
                  <CardDescription>{data.weather.source}</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Suhu</p>
                    <p className="font-semibold">
                      {data.weather.temperatureC} °C
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Curah Hujan</p>
                    <p className="font-semibold">
                      {data.weather.rain7DayMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Hari Hujan</p>
                    <p className="font-semibold">
                      {data.weather.rainDaysNext7} hari
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {selected ? (
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <MapPin
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      <span>{selected.code}</span>
                    </CardTitle>
                    {selected.openAnomalyCount > 0 ? (
                      <Badge variant="destructive">
                        {selected.openAnomalyCount} Anomali OPEN
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Data Bersih</Badge>
                    )}
                  </div>
                  <CardDescription>
                    {selected.name} · {selected.afdeling}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3 rounded-md border border-border bg-muted/30 p-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Luas Blok</p>
                      <p className="font-semibold">
                        {selected.areaHa.toFixed(2)} ha
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Tahun Tanam
                      </p>
                      <p className="font-semibold">{selected.plantingYear}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Rata-rata ton/ha
                      </p>
                      <p className="font-semibold">
                        {selected.avgYieldPerHa.toFixed(2)} t/ha
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Prediksi ({selected.forecastPeriod ?? "-"})
                      </p>
                      <p className="font-semibold">
                        {selected.predictedTbsTon !== null
                          ? `${selected.predictedTbsTon.toFixed(1)} ton`
                          : "Belum ada"}
                      </p>
                    </div>
                  </div>

                  {selected.requiredHarvesters !== null ? (
                    <p className="text-xs text-muted-foreground">
                      Estimasi operasional:{" "}
                      <strong className="text-foreground">
                        {selected.requiredHarvesters} pemanen (HK)
                      </strong>{" "}
                      &{" "}
                      <strong className="text-foreground">
                        {selected.requiredTrucks} truk
                      </strong>
                      .
                    </p>
                  ) : null}

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href="/forecasts"
                      className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      Buka Prediksi & SHAP
                    </Link>
                    <Link
                      href="/operations"
                      className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium text-foreground hover:bg-accent"
                    >
                      Rencana Armada
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-6 text-sm text-muted-foreground">
                  Klik salah satu poligon blok di peta untuk melihat detail
                  agronomi dan prediksi.
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
