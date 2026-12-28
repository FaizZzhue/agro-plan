import { prisma } from "@/lib/prisma";
import { decimalToNumber } from "@/lib/serialize";

// Pelalawan, Riau — representative Indonesian oil palm plantation region
const ESTATE_ORIGIN_LAT = 0.382;
const ESTATE_ORIGIN_LNG = 101.675;

export type EstateWeather = {
  temperatureC: number;
  rain7DayMm: number;
  rainDaysNext7: number;
  source: string;
} | null;

export type MapBlockFeature = {
  id: string;
  code: string;
  name: string;
  afdeling: string;
  areaHa: number;
  plantingYear: number;
  soilType: string | null;
  avgYieldPerHa: number;
  latestTbsTon: number | null;
  latestPeriod: string | null;
  predictedTbsTon: number | null;
  forecastPeriod: string | null;
  requiredHarvesters: number | null;
  requiredTrucks: number | null;
  openAnomalyCount: number;
  belowEstateAverage: boolean;
  center: [number, number];
  polygon: Array<[number, number]>;
};

function buildBlockPolygon(
  afdelingIndex: number,
  blockIndexInAfd: number,
  areaHa: number,
): { center: [number, number]; polygon: Array<[number, number]> } {
  // 1 degree lat/lng near equator ≈ 111.32 km; 40 ha ≈ 632m x 632m ≈ 0.0057 deg
  const sideDeg = Math.max(0.0038, Math.min(0.0072, Math.sqrt(areaHa / 40) * 0.0054));
  const gap = 0.0007;
  const col = blockIndexInAfd % 3;
  const row = Math.floor(blockIndexInAfd / 3);

  const baseLat = ESTATE_ORIGIN_LAT - afdelingIndex * 0.0145 - row * (sideDeg + gap);
  const baseLng = ESTATE_ORIGIN_LNG + col * (sideDeg + gap);

  const south = Number((baseLat - sideDeg).toFixed(6));
  const north = Number(baseLat.toFixed(6));
  const west = Number(baseLng.toFixed(6));
  const east = Number((baseLng + sideDeg).toFixed(6));

  return {
    center: [Number(((north + south) / 2).toFixed(6)), Number(((west + east) / 2).toFixed(6))],
    polygon: [
      [north, west],
      [north, east],
      [south, east],
      [south, west],
    ],
  };
}

async function fetchEstateWeather(): Promise<EstateWeather> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${ESTATE_ORIGIN_LAT}` +
      `&longitude=${ESTATE_ORIGIN_LNG}&current=temperature_2m&daily=precipitation_sum&timezone=Asia%2FJakarta`;
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      current?: { temperature_2m?: number };
      daily?: { precipitation_sum?: number[] };
    };
    const rainList = json.daily?.precipitation_sum ?? [];
    const totalRain = rainList.reduce((acc, val) => acc + (Number(val) || 0), 0);
    const rainDays = rainList.filter((val) => (Number(val) || 0) >= 1.0).length;
    return {
      temperatureC: Number((json.current?.temperature_2m ?? 0).toFixed(1)),
      rain7DayMm: Number(totalRain.toFixed(1)),
      rainDaysNext7: rainDays,
      source: "Open-Meteo (Pelalawan, Riau)",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getPlantationMapData() {
  const [blocks, productions, forecasts, openAnomalies, weather] =
    await Promise.all([
      prisma.block.findMany({
        where: { isActive: true },
        orderBy: [{ afdeling: "asc" }, { code: "asc" }],
      }),
      prisma.productionRecord.findMany({
        where: {
          OR: [
            { anomalyFlag: { is: null } },
            { anomalyFlag: { is: { status: { not: "REJECTED" } } } },
          ],
        },
        orderBy: [{ year: "desc" }, { month: "desc" }],
        take: 1000,
      }),
      prisma.forecastResult.findMany({
        orderBy: { generatedAt: "desc" },
        take: 150,
      }),
      prisma.anomalyFlag.findMany({
        where: { status: "OPEN" },
        include: { productionRecord: { select: { blockId: true } } },
      }),
      fetchEstateWeather(),
    ]);

  const prodStats = new Map<
    string,
    { totalTon: number; totalHa: number; latestTon: number; latestPeriod: string }
  >();
  for (const row of productions) {
    const tbs = decimalToNumber(row.tbsTon);
    const ha = decimalToNumber(row.harvestAreaHa);
    const period = `${row.year}-${String(row.month).padStart(2, "0")}`;
    const existing = prodStats.get(row.blockId);
    if (!existing) {
      prodStats.set(row.blockId, {
        totalTon: tbs,
        totalHa: ha,
        latestTon: tbs,
        latestPeriod: period,
      });
    } else {
      existing.totalTon += tbs;
      existing.totalHa += ha;
    }
  }

  const latestForecastMap = new Map<
    string,
    {
      predictedTbsTon: number;
      forecastPeriod: string;
      requiredHarvesters: number;
      requiredTrucks: number;
    }
  >();
  for (const f of forecasts) {
    if (!latestForecastMap.has(f.blockId)) {
      latestForecastMap.set(f.blockId, {
        predictedTbsTon: decimalToNumber(f.predictedTbsTon),
        forecastPeriod: `${f.targetYear}-${String(f.targetMonth).padStart(2, "0")}`,
        requiredHarvesters: f.requiredHarvesters,
        requiredTrucks: f.requiredTrucks,
      });
    }
  }

  const openAnomalyCountMap = new Map<string, number>();
  for (const flag of openAnomalies) {
    const bId = flag.productionRecord.blockId;
    openAnomalyCountMap.set(bId, (openAnomalyCountMap.get(bId) ?? 0) + 1);
  }

  const yields: number[] = [];
  for (const b of blocks) {
    const st = prodStats.get(b.id);
    if (st && st.totalHa > 0) {
      yields.push(st.totalTon / st.totalHa);
    }
  }
  const estateAvgYieldPerHa =
    yields.length > 0
      ? Number((yields.reduce((a, b) => a + b, 0) / yields.length).toFixed(2))
      : 0;

  const afdelingIndexMap = new Map<string, number>();
  const afdelingCounter = new Map<string, number>();

  const features: MapBlockFeature[] = blocks.map((b) => {
    if (!afdelingIndexMap.has(b.afdeling)) {
      afdelingIndexMap.set(b.afdeling, afdelingIndexMap.size);
    }
    const afdIdx = afdelingIndexMap.get(b.afdeling) ?? 0;
    const blockIdx = afdelingCounter.get(b.afdeling) ?? 0;
    afdelingCounter.set(b.afdeling, blockIdx + 1);

    const areaHa = decimalToNumber(b.areaHa);
    const geom = buildBlockPolygon(afdIdx, blockIdx, areaHa);
    const st = prodStats.get(b.id);
    const avgYield =
      st && st.totalHa > 0 ? Number((st.totalTon / st.totalHa).toFixed(2)) : 0;
    const forecast = latestForecastMap.get(b.id);

    return {
      id: b.id,
      code: b.code,
      name: b.name,
      afdeling: b.afdeling,
      areaHa,
      plantingYear: b.plantingYear,
      soilType: b.soilType,
      avgYieldPerHa: avgYield,
      latestTbsTon: st?.latestTon ?? null,
      latestPeriod: st?.latestPeriod ?? null,
      predictedTbsTon: forecast?.predictedTbsTon ?? null,
      forecastPeriod: forecast?.forecastPeriod ?? null,
      requiredHarvesters: forecast?.requiredHarvesters ?? null,
      requiredTrucks: forecast?.requiredTrucks ?? null,
      openAnomalyCount: openAnomalyCountMap.get(b.id) ?? 0,
      belowEstateAverage: avgYield > 0 && avgYield < estateAvgYieldPerHa,
      center: geom.center,
      polygon: geom.polygon,
    };
  });

  return {
    estateCenter: [ESTATE_ORIGIN_LAT - 0.012, ESTATE_ORIGIN_LNG + 0.008] as [
      number,
      number,
    ],
    estateAvgYieldPerHa,
    weather,
    blocks: features,
  };
}
