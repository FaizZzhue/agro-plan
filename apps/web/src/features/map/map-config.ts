import type { EstateWeather, MapBlockFeature } from "@/server/services/map.service";

export type MapBaseLayer = "satellite" | "street";
export type MapColorMode = "productivity" | "anomaly" | "forecast";

export type MapResponseData = {
  estateCenter: [number, number];
  estateAvgYieldPerHa: number;
  weather: EstateWeather;
  blocks: MapBlockFeature[];
};

export const MAP_COLOR_OPTIONS = [
  { value: "productivity", label: "Warna: Produktivitas (ton/ha)" },
  { value: "anomaly", label: "Warna: Status Anomali" },
  { value: "forecast", label: "Warna: Prediksi TBS" },
] as const;

export const MAP_TILE_URLS = {
  satellite: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  boundaries: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
  street: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
} as const;

export function getPolygonColor(block: MapBlockFeature, colorMode: MapColorMode): string {
  if (colorMode === "anomaly") return block.openAnomalyCount > 0 ? "#dc2626" : "#15803d";
  if (colorMode === "forecast") {
    if (block.predictedTbsTon === null) return "#64748b";
    if (block.predictedTbsTon >= 85) return "#166534";
    return block.predictedTbsTon >= 65 ? "#22c55e" : "#d97706";
  }
  if (block.avgYieldPerHa <= 0) return "#64748b";
  return block.belowEstateAverage ? "#ea580c" : "#16a34a";
}
