"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertBanner, FeatureHeader, FilterPills } from "@/components/ui/feature-shell";
import { MAP_COLOR_OPTIONS, type MapBaseLayer, type MapColorMode, type MapResponseData } from "@/features/map/map-config";
import { MapSidePanel } from "@/features/map/map-side-panel";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet } from "@/lib/api-client";
import type { MapBlockFeature } from "@/server/services/map.service";

const LeafletCanvas = dynamic(() => import("@/features/map/leaflet-canvas").then((m) => m.LeafletCanvas), {
  ssr: false,
  loading: () => <div className="flex h-[460px] items-center justify-center rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">Memuat citra satelit Esri World Imagery...</div>,
});

export function PlantationMapView() {
  const [selected, setSelected] = useState<MapBlockFeature | null>(null);
  const [baseLayer, setBaseLayer] = useState<MapBaseLayer>("satellite");
  const [colorMode, setColorMode] = useState<MapColorMode>("productivity");

  const fetcher = useCallback(() => apiGet<MapResponseData>("/api/map", "Gagal memuat data peta blok."), []);
  const { data, loading, error, reload } = useApiQuery<MapResponseData | null>(fetcher, null);
  const activeBlock = selected ?? data?.blocks[0] ?? null;

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Peta Satelit Blok Perkebunan"
        description="Pemetaan spasial blok kelapa sawit berbasis citra satelit Esri World Imagery dengan overlay produktivitas, anomali, dan prediksi TBS."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang peta blok"
        actions={
          <>
            <Button type="button" size="sm" variant={baseLayer === "satellite" ? "default" : "outline"} onClick={() => setBaseLayer("satellite")}>
              <Layers className="h-3.5 w-3.5" aria-hidden="true" /><span>Satelit</span>
            </Button>
            <Button type="button" size="sm" variant={baseLayer === "street" ? "default" : "outline"} onClick={() => setBaseLayer("street")}>Peta Jalan</Button>
          </>
        }
      />
      <AlertBanner error={error} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterPills options={MAP_COLOR_OPTIONS} value={colorMode} onChange={setColorMode} />
        <Badge variant="outline">Koordinat Blok Simulasi — Pelalawan, Riau</Badge>
      </div>
      {loading || !data ? (
        <p className="text-sm text-muted-foreground">Memuat peta blok...</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeafletCanvas center={data.estateCenter} blocks={data.blocks} selectedId={activeBlock?.id ?? null} baseLayer={baseLayer} colorMode={colorMode} onSelectBlock={setSelected} />
          </div>
          <MapSidePanel weather={data.weather} selected={activeBlock} />
        </div>
      )}
    </section>
  );
}
