import { mlClient } from "@/lib/ml-client";
import { prisma } from "@/lib/prisma";
import { decimalToNumber, serializeRecord } from "@/lib/serialize";
import { getPlantationMapData } from "@/server/services/map.service";

export async function getDashboardSummary() {
  const [
    activeBlocks,
    openAnomalyCount,
    totalProductionCount,
    activeModel,
    recentProductions,
    recentForecasts,
    openAnomalies,
    mlHealth,
    mapData,
    userRoleGroups,
  ] = await Promise.all([
    prisma.block.findMany({
      where: { isActive: true },
      orderBy: [{ afdeling: "asc" }, { code: "asc" }],
    }),
    prisma.anomalyFlag.count({ where: { status: "OPEN" } }),
    prisma.productionRecord.count(),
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
      orderBy: [
        { targetYear: "desc" },
        { targetMonth: "desc" },
        { generatedAt: "desc" },
      ],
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
    getPlantationMapData(),
    prisma.user.groupBy({
      by: ["role"],
      where: { isActive: true },
      _count: { _all: true },
    }),
  ]);

  const roleUserCounts: Record<string, number> = {
    ADMIN: 0,
    SUPERVISOR: 0,
    PETUGAS_PENCATAT: 0,
  };
  for (const grp of userRoleGroups) {
    const key = grp.role === "PENGELOLA" ? "ADMIN" : grp.role;
    roleUserCounts[key] = (roleUserCounts[key] ?? 0) + grp._count._all;
  }

  const totalAreaHa = Number(
    activeBlocks
      .reduce((sum, b) => sum + decimalToNumber(b.areaHa), 0)
      .toFixed(1),
  );

  // Aggregate monthly historical production & area for ton and ton/ha curves
  const monthlyActual = new Map<string, { ton: number; ha: number }>();
  for (const row of recentProductions) {
    const key = `${row.year}-${String(row.month).padStart(2, "0")}`;
    const prev = monthlyActual.get(key) ?? { ton: 0, ha: 0 };
    prev.ton += decimalToNumber(row.tbsTon);
    prev.ha += decimalToNumber(row.harvestAreaHa);
    monthlyActual.set(key, prev);
  }

  const latestForecastPerBlockPeriod = new Map<
    string,
    { period: string; ton: number; harvesters: number; trucks: number }
  >();
  for (const f of recentForecasts) {
    const period = `${f.targetYear}-${String(f.targetMonth).padStart(2, "0")}`;
    const dedupKey = `${f.blockId}-${period}`;
    if (!latestForecastPerBlockPeriod.has(dedupKey)) {
      latestForecastPerBlockPeriod.set(dedupKey, {
        period,
        ton: decimalToNumber(f.predictedTbsTon),
        harvesters: f.requiredHarvesters,
        trucks: f.requiredTrucks,
      });
    }
  }

  const monthlyForecast = new Map<
    string,
    { ton: number; harvesters: number; trucks: number }
  >();
  for (const item of latestForecastPerBlockPeriod.values()) {
    const prev = monthlyForecast.get(item.period) ?? {
      ton: 0,
      harvesters: 0,
      trucks: 0,
    };
    prev.ton += item.ton;
    prev.harvesters += item.harvesters;
    prev.trucks += item.trucks;
    monthlyForecast.set(item.period, prev);
  }

  const allPeriods = Array.from(
    new Set([...monthlyActual.keys(), ...monthlyForecast.keys()]),
  )
    .sort()
    .slice(-12);

  const trendSeries = allPeriods.map((period) => {
    const act = monthlyActual.get(period);
    const fc = monthlyForecast.get(period);
    return {
      period,
      actualTon: act ? Number(act.ton.toFixed(2)) : null,
      actualYieldPerHa:
        act && act.ha > 0 ? Number((act.ton / act.ha).toFixed(2)) : null,
      forecastTon: fc ? Number(fc.ton.toFixed(2)) : null,
    };
  });

  const sortedActualPeriods = Array.from(monthlyActual.keys()).sort();
  const latestActualPeriod = sortedActualPeriods.at(-1) ?? null;
  const latestMonthActualTon = latestActualPeriod
    ? Number((monthlyActual.get(latestActualPeriod)?.ton ?? 0).toFixed(1))
    : 0;

  const sortedForecastPeriods = Array.from(monthlyForecast.keys()).sort();
  const nextForecastPeriod = sortedForecastPeriods.at(-1) ?? null;
  const nextForecastSummary = nextForecastPeriod
    ? monthlyForecast.get(nextForecastPeriod)
    : null;

  const dataHealthPct =
    totalProductionCount > 0
      ? Math.max(
          0,
          Math.min(
            100,
            Math.round(
              ((totalProductionCount - openAnomalyCount) /
                totalProductionCount) *
                100,
            ),
          ),
        )
      : 100;

  const optimalBlockCount = mapData.blocks.filter(
    (b) => b.avgYieldPerHa > 0 && !b.belowEstateAverage && b.openAnomalyCount === 0,
  ).length;
  const belowAvgBlockCount = mapData.blocks.filter(
    (b) => b.belowEstateAverage,
  ).length;
  const anomalyBlockCount = mapData.blocks.filter(
    (b) => b.openAnomalyCount > 0,
  ).length;

  const mlEngineStatus: "HEALTHY" | "COLD_START" | "UNAVAILABLE" = mlHealth.ok
    ? "HEALTHY"
    : mlHealth.retryable
      ? "COLD_START"
      : "UNAVAILABLE";

  const cutoff24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const nowDate = new Date();
  const monthStart = new Date(Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth(), 1));

  const [
    waitingTaraCount,
    pendingVerifyTicketCount,
    restanOver24hCount,
    unverifiedWorkLogCount,
    reconciledTicketsThisMonth,
    recentMillWaits,
    recentWorkLogs,
  ] = await Promise.all([
    prisma.weighTicket.count({ where: { status: "MENUNGGU_TARA" } }),
    prisma.weighTicket.count({ where: { status: "PERLU_VERIFIKASI" } }),
    prisma.weighTicket.count({ where: { restanKg: { gt: 0 }, ticketDate: { lte: cutoff24h } } }),
    prisma.harvestWorkLog.count({ where: { isVerified: false } }),
    prisma.weighTicket.count({
      where: { reconciledAt: { not: null }, ticketDate: { gte: monthStart } },
    }),
    prisma.weighTicket.findMany({
      where: { millWaitMinutes: { not: null } },
      select: { millWaitMinutes: true },
      orderBy: { ticketDate: "desc" },
      take: 20,
    }),
    prisma.harvestWorkLog.findMany({
      where: { attendance: "HADIR" },
      select: { harvestedKg: true, effectiveHours: true },
      orderBy: { workDate: "desc" },
      take: 40,
    }),
  ]);

  const avgMillWaitMinutes =
    recentMillWaits.length > 0
      ? Math.round(
          recentMillWaits.reduce((s, r) => s + (r.millWaitMinutes ?? 0), 0) /
            recentMillWaits.length,
        )
      : 0;

  const totalWorkedHrs = recentWorkLogs.reduce(
    (s, r) => s + decimalToNumber(r.effectiveHours),
    0,
  );
  const totalWorkedKg = recentWorkLogs.reduce(
    (s, r) => s + decimalToNumber(r.harvestedKg),
    0,
  );
  const avgHarvesterKgPerHour =
    totalWorkedHrs > 0 ? Number((totalWorkedKg / totalWorkedHrs).toFixed(1)) : 0;

  return {
    dailyOps: {
      waitingTaraCount,
      pendingVerifyTicketCount,
      restanOver24hCount,
      unverifiedWorkLogCount,
      reconciledTicketsThisMonth,
      avgMillWaitMinutes,
      avgHarvesterKgPerHour,
    },
    kpis: {
      activeBlockCount: activeBlocks.length,
      totalAreaHa,
      estateAvgYieldPerHa: mapData.estateAvgYieldPerHa,
      dataHealthPct,
      latestActualPeriod,
      latestMonthActualTon,
      nextForecastPeriod,
      nextMonthForecastTon: Number((nextForecastSummary?.ton ?? 0).toFixed(1)),
      totalRequiredHarvesters: nextForecastSummary?.harvesters ?? 0,
      totalRequiredTrucks: nextForecastSummary?.trucks ?? 0,
      openAnomalyCount,
      optimalBlockCount,
      belowAvgBlockCount,
      anomalyBlockCount,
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
    roleUserCounts,
    weather: mapData.weather,
    estateCenter: mapData.estateCenter,
    mapBlocks: mapData.blocks,
    trendSeries,
    recentOpenAnomalies: serializeRecord(openAnomalies),
  };
}
