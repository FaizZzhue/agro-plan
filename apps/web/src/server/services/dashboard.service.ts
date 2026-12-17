import { mlClient } from "@/lib/ml-client";
import { prisma } from "@/lib/prisma";
import { decimalToNumber, serializeRecord } from "@/lib/serialize";

export async function getDashboardSummary() {
  const [
    activeBlockCount,
    openAnomalyCount,
    activeModel,
    recentProductions,
    recentForecasts,
    openAnomalies,
    mlHealth,
  ] = await Promise.all([
    prisma.block.count({ where: { isActive: true } }),
    prisma.anomalyFlag.count({ where: { status: "OPEN" } }),
    prisma.modelVersion.findFirst({
      where: { isActive: true },
      orderBy: { trainedAt: "desc" },
    }),
    prisma.productionRecord.findMany({
      where: {
        OR: [
          { anomalyFlag: { is: null } },
          { anomalyFlag: { is: { status: { not: "REJECTED" } } } },
        ],
      },
      include: {
        block: { select: { code: true, name: true, afdeling: true } },
      },
      orderBy: [{ year: "desc" }, { month: "desc" }],
      take: 600,
    }),
    prisma.forecastResult.findMany({
      include: {
        block: { select: { code: true } },
      },
      orderBy: [{ targetYear: "desc" }, { targetMonth: "desc" }, { generatedAt: "desc" }],
      take: 120,
    }),
    prisma.anomalyFlag.findMany({
      where: { status: "OPEN" },
      include: {
        productionRecord: {
          include: { block: { select: { code: true, name: true } } },
        },
      },
      orderBy: { detectedAt: "desc" },
      take: 5,
    }),
    mlClient.checkHealth(),
  ]);

  // Aggregate monthly historical production
  const monthlyActual = new Map<string, number>();
  for (const row of recentProductions) {
    const key = `${row.year}-${String(row.month).padStart(2, "0")}`;
    monthlyActual.set(
      key,
      Number(((monthlyActual.get(key) ?? 0) + decimalToNumber(row.tbsTon)).toFixed(2)),
    );
  }

  // Aggregate monthly forecasts (dedup latest per block+period)
  const latestForecastPerBlockPeriod = new Map<string, { period: string; ton: number }>();
  for (const f of recentForecasts) {
    const period = `${f.targetYear}-${String(f.targetMonth).padStart(2, "0")}`;
    const dedupKey = `${f.blockId}-${period}`;
    if (!latestForecastPerBlockPeriod.has(dedupKey)) {
      latestForecastPerBlockPeriod.set(dedupKey, {
        period,
        ton: decimalToNumber(f.predictedTbsTon),
      });
    }
  }
  const monthlyForecast = new Map<string, number>();
  for (const item of latestForecastPerBlockPeriod.values()) {
    monthlyForecast.set(
      item.period,
      Number(((monthlyForecast.get(item.period) ?? 0) + item.ton).toFixed(2)),
    );
  }

  const allPeriods = Array.from(
    new Set([...monthlyActual.keys(), ...monthlyForecast.keys()]),
  )
    .sort()
    .slice(-12);

  const trendSeries = allPeriods.map((period) => ({
    period,
    actualTon: monthlyActual.get(period) ?? null,
    forecastTon: monthlyForecast.get(period) ?? null,
  }));

  const sortedActualPeriods = Array.from(monthlyActual.keys()).sort();
  const latestActualPeriod = sortedActualPeriods.at(-1) ?? null;
  const latestMonthActualTon = latestActualPeriod
    ? (monthlyActual.get(latestActualPeriod) ?? 0)
    : 0;

  const sortedForecastPeriods = Array.from(monthlyForecast.keys()).sort();
  const nextForecastPeriod = sortedForecastPeriods.at(-1) ?? null;
  const nextMonthForecastTon = nextForecastPeriod
    ? (monthlyForecast.get(nextForecastPeriod) ?? 0)
    : 0;

  // Block productivity ranking (ton/ha)
  const blockYieldMap = new Map<string, { blockCode: string; ton: number; ha: number }>();
  for (const row of recentProductions) {
    const entry = blockYieldMap.get(row.block.code) ?? {
      blockCode: row.block.code,
      ton: 0,
      ha: 0,
    };
    entry.ton += decimalToNumber(row.tbsTon);
    entry.ha += decimalToNumber(row.harvestAreaHa);
    blockYieldMap.set(row.block.code, entry);
  }

  const rankedBlocks = Array.from(blockYieldMap.values())
    .map((item) => ({
      blockCode: item.blockCode,
      yieldPerHa: item.ha > 0 ? Number((item.ton / item.ha).toFixed(2)) : 0,
    }))
    .sort((a, b) => b.yieldPerHa - a.yieldPerHa);

  const topAndBottomBlocks =
    rankedBlocks.length <= 8
      ? rankedBlocks
      : [...rankedBlocks.slice(0, 4), ...rankedBlocks.slice(-4)];

  const mlEngineStatus: "HEALTHY" | "COLD_START" | "UNAVAILABLE" = mlHealth.ok
    ? "HEALTHY"
    : mlHealth.retryable
      ? "COLD_START"
      : "UNAVAILABLE";

  return {
    kpis: {
      activeBlockCount,
      latestActualPeriod,
      latestMonthActualTon,
      nextForecastPeriod,
      nextMonthForecastTon,
      openAnomalyCount,
      activeModel: activeModel
        ? {
            versionTag: activeModel.versionTag,
            algorithm: activeModel.algorithm,
            r2: activeModel.r2,
            rmse: activeModel.rmse,
            isDemoBaseline: activeModel.versionTag.includes("baseline"),
          }
        : null,
    },
    mlEngineStatus,
    trendSeries,
    topAndBottomBlocks,
    recentOpenAnomalies: serializeRecord(openAnomalies),
  };
}
