"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getPolygonColor, MAP_TILE_URLS, type MapBaseLayer, type MapColorMode } from "@/features/map/map-config";
import type { MapBlockFeature } from "@/server/services/map.service";

export type { MapBaseLayer, MapColorMode };

type LeafletCanvasProps = {
  center: [number, number];
  blocks: readonly MapBlockFeature[];
  selectedId: string | null;
  baseLayer: MapBaseLayer;
  colorMode: MapColorMode;
  onSelectBlock: (block: MapBlockFeature) => void;
};

export function LeafletCanvas({ center, blocks, selectedId, baseLayer, colorMode, onSelectBlock }: LeafletCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const polyGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { center, zoom: 14, zoomControl: true });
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
      L.tileLayer(MAP_TILE_URLS.satellite, { attribution: "Tiles &copy; Esri World Imagery", maxZoom: 18 }).addTo(tileGroup);
      L.tileLayer(MAP_TILE_URLS.boundaries, { maxZoom: 18, opacity: 0.75 }).addTo(tileGroup);
    } else {
      L.tileLayer(MAP_TILE_URLS.street, { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(tileGroup);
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
      const polygon = L.polygon(block.polygon, { color: isSelected ? "#ffffff" : fillColor, weight: isSelected ? 3 : 2, fillColor, fillOpacity: isSelected ? 0.55 : 0.35 });
      polygon.bindTooltip(`${block.code} (${block.avgYieldPerHa > 0 ? `${block.avgYieldPerHa} t/ha` : "Baru"})`, { permanent: true, direction: "center", className: "text-xs font-semibold" });
      polygon.on("click", () => onSelectBlock(block));
      polygon.addTo(polyGroup);
      bounds.push(...block.polygon);
    }
    if (bounds.length > 0 && !selectedId) map.fitBounds(L.latLngBounds(bounds), { padding: [28, 28] });
  }, [blocks, colorMode, selectedId, onSelectBlock]);

  return <div ref={containerRef} className="h-[460px] w-full rounded-lg border border-border" aria-label="Peta satelit blok perkebunan kelapa sawit" />;
}
