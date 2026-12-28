"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Expand } from "lucide-react";
import type { MapBlockFeature } from "@/server/services/map.service";

const LeafletCanvas = dynamic(
  () =>
    import("@/features/map/leaflet-canvas").then((mod) => mod.LeafletCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[260px] items-center justify-center rounded-2xl bg-muted text-xs text-muted-foreground">
        Memuat citra satelit blok...
      </div>
    ),
  },
);

type DashboardMapCardProps = {
  center: [number, number];
  blocks: readonly MapBlockFeature[];
  nextForecastPeriod: string | null;
  totalAreaHa: number;
};

export function DashboardMapCard({
  center,
  blocks,
  nextForecastPeriod,
  totalAreaHa,
}: DashboardMapCardProps) {
  return (
    <div className="relative h-full min-h-[270px] overflow-hidden rounded-2xl border border-border bg-card">
      <div className="h-[275px] w-full [&_.leaflet-container]:!h-full [&_.leaflet-container]:!rounded-2xl [&_.leaflet-container]:!border-0">
        <LeafletCanvas
          center={center}
          blocks={blocks}
          selectedId={null}
          baseLayer="satellite"
          colorMode="productivity"
          onSelectBlock={() => undefined}
        />
      </div>

      {/* Floating top-left site pill */}
      <div className="pointer-events-none absolute left-3 top-3 z-[400] rounded-xl bg-card/95 px-3 py-1.5 shadow-sm">
        <p className="text-[10px] font-medium text-muted-foreground">
          Peta Satelit Kebun
        </p>
        <p className="text-xs font-semibold text-foreground">
          Pelalawan, Riau · {blocks.length} Blok
        </p>
      </div>

      {/* Floating top-right expand link */}
      <Link
        href="/map"
        className="absolute right-3 top-3 z-[400] inline-flex items-center gap-1.5 rounded-xl bg-card/95 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Peta Penuh</span>
      </Link>

      {/* Floating bottom-left harvest/area summary pill */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex items-center gap-4 rounded-xl bg-card/95 px-3.5 py-2 shadow-sm">
        <div>
          <p className="text-[10px] text-muted-foreground">Target Prediksi</p>
          <p className="text-xs font-semibold text-foreground">
            {nextForecastPeriod ?? "Belum diprediksi"}
          </p>
        </div>
        <div className="h-6 w-px bg-border" />
        <div>
          <p className="text-[10px] text-muted-foreground">Luas Terpantau</p>
          <p className="text-xs font-semibold text-foreground">
            {totalAreaHa} ha
          </p>
        </div>
      </div>
    </div>
  );
}
