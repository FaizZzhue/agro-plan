"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapBlockFeature } from "@/server/services/map.service";

export type MapBaseLayer = "satellite" | "street";
export type MapColorMode = "productivity" | "anomaly" | "forecast";

type LeafletCanvasProps = {
  center: [number, number];
  blocks: readonly MapBlockFeature[];
  selectedId: string | null;
  baseLayer: MapBaseLayer;
  colorMode: MapColorMode;
  onSelectBlock: (block: MapBlockFeature) => void;
};

function getPolygonColor(
  block: MapBlockFeature,
  colorMode: MapColorMode,
): string {
  if (colorMode === "anomaly") {
    return block.openAnomalyCount > 0 ? "#dc2626" : "#15803d";
  }
  if (colorMode === "forecast") {
    if (block.predictedTbsTon === null) return "#64748b";
    if (block.predictedTbsTon >= 85) return "#166534";
    if (block.predictedTbsTon >= 65) return "#22c55e";
    return "#d97706";
  }
  if (block.avgYieldPerHa <= 0) return "#64748b";
  return block.belowEstateAverage ? "#ea580c" : "#16a34a";
}

export function LeafletCanvas({
  center,
  blocks,
  selectedId,
  baseLayer,
  colorMode,
  onSelectBlock,
}: LeafletCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const polyGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom: 14,
      zoomControl: true,
    });
    mapRef.current = map;
    tileGroupRef.current = L.layerGroup().addTo(map);
    polyGroupRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      tileGroupRef.current = null;
      polyGroupRef.current = null;
    };
  }, [center]);

  useEffect(() => {
    const tileGroup = tileGroupRef.current;
    if (!tileGroup) return;
    tileGroup.clearLayers();

    if (baseLayer === "satellite") {
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri World Imagery",
          maxZoom: 18,
        },
      ).addTo(tileGroup);
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, opacity: 0.75 },
      ).addTo(tileGroup);
    } else {
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(tileGroup);
    }
  }, [baseLayer]);

  useEffect(() => {
    const polyGroup = polyGroupRef.current;
    const map = mapRef.current;
    if (!polyGroup || !map) return;
    polyGroup.clearLayers();

    const bounds: L.LatLngExpression[] = [];
    for (const block of blocks) {
      const fillColor = getPolygonColor(block, colorMode);
      const isSelected = block.id === selectedId;
      const polygon = L.polygon(block.polygon, {
        color: isSelected ? "#ffffff" : fillColor,
        weight: isSelected ? 3 : 2,
        fillColor,
        fillOpacity: isSelected ? 0.55 : 0.35,
      });

      polygon.bindTooltip(
        `${block.code} (${block.avgYieldPerHa > 0 ? `${block.avgYieldPerHa} t/ha` : "Baru"})`,
        { permanent: true, direction: "center", className: "text-xs font-semibold" },
      );
      polygon.on("click", () => onSelectBlock(block));
      polygon.addTo(polyGroup);
      bounds.push(...block.polygon);
    }

    if (bounds.length > 0 && !selectedId) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [28, 28] });
    }
  }, [blocks, colorMode, selectedId, onSelectBlock]);

  return (
    <div
      ref={containerRef}
      className="h-[460px] w-full rounded-lg border border-border"
      aria-label="Peta satelit blok perkebunan kelapa sawit"
    />
  );
}
