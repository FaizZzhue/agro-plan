import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { decimalToNumber, serializeRecord } from "@/lib/serialize";

export async function getReconciliationPreview(year: number, month: number) {
  const startDate = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
  const endDate = new Date(Date.UTC(year, month, 1, 0, 0, 0));
  const cutoff24h = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const [verifiedTickets, workLogs, existingRecords, restanTickets, queueTickets] =
    await Promise.all([
      prisma.weighTicket.findMany({
        where: {
          status: "TERVERIFIKASI",
          ticketDate: { gte: startDate, lt: endDate },
        },
        include: { block: { select: { id: true, code: true, name: true, areaHa: true } } },
      }),
      prisma.harvestWorkLog.findMany({
        where: {
          attendance: "HADIR",
          workDate: { gte: startDate, lt: endDate },
        },
      }),
      prisma.productionRecord.findMany({
        where: { year, month },
        select: { blockId: true, tbsTon: true },
      }),
      prisma.weighTicket.findMany({
        where: {
          restanKg: { gt: 0 },
          ticketDate: { lte: cutoff24h },
        },
        include: {
          block: { select: { code: true, name: true } },
          truck: { select: { plateNumber: true } },
        },
        orderBy: { ticketDate: "asc" },
        take: 30,
      }),
      prisma.weighTicket.findMany({
        where: { millWaitMinutes: { not: null } },
        include: {
          block: { select: { code: true } },
          truck: { select: { plateNumber: true, driverName: true } },
        },
        orderBy: { ticketDate: "desc" },
        take: 20,
      }),
    ]);

  const existingByBlock = new Map(
    existingRecords.map((r) => [r.blockId, decimalToNumber(r.tbsTon)]),
  );

  const blockAgg = new Map<
    string,
    {
      blockId: string;
      blockCode: string;
      blockName: string;
      areaHa: number;
      ticketCount: number;
      reconciledTicketCount: number;
      totalNettoKg: number;
      totalBunches: number;
      totalHk: number;
      activeDays: Set<string>;
    }
  >();

  for (const t of verifiedTickets) {
    const entry = blockAgg.get(t.blockId) ?? {
      blockId: t.blockId,
      blockCode: t.block.code,
      blockName: t.block.name,
      areaHa: decimalToNumber(t.block.areaHa),
      ticketCount: 0,
      reconciledTicketCount: 0,
      totalNettoKg: 0,
      totalBunches: 0,
      totalHk: 0,
      activeDays: new Set<string>(),
    };
    entry.ticketCount += 1;
    if (t.reconciledAt) entry.reconciledTicketCount += 1;
    entry.totalNettoKg += t.nettoKg ? decimalToNumber(t.nettoKg) : 0;
    entry.totalBunches += t.bunchCount;
    blockAgg.set(t.blockId, entry);
  }

  for (const log of workLogs) {
    const entry = blockAgg.get(log.blockId);
    if (!entry) continue;
    entry.totalHk += 1;
    entry.activeDays.add(log.workDate.toISOString().slice(0, 10));
  }

  const blockSummaries = Array.from(blockAgg.values()).map((item) => {
    const tbsTon = Number((item.totalNettoKg / 1000).toFixed(2));
    const avgBjrKg =
      item.totalBunches > 0
        ? Number((item.totalNettoKg / item.totalBunches).toFixed(2))
        : null;
    const avgActiveHarvesters =
      item.activeDays.size > 0
        ? Number((item.totalHk / item.activeDays.size).toFixed(1))
        : 0;
    return {
      blockId: item.blockId,
      blockCode: item.blockCode,
      blockName: item.blockName,
      areaHa: item.areaHa,
      ticketCount: item.ticketCount,
      alreadyReconciled:
        item.ticketCount > 0 && item.reconciledTicketCount === item.ticketCount,
      tbsTon,
      totalBunches: item.totalBunches,
      avgBjrKg,
      totalHk: item.totalHk,
      avgActiveHarvesters,
      existingProductionTon: existingByBlock.get(item.blockId) ?? null,
    };
  });

  const avgWaitMinutes =
    queueTickets.length > 0
      ? Math.round(
          queueTickets.reduce((sum, t) => sum + (t.millWaitMinutes ?? 0), 0) /
            queueTickets.length,
        )
      : 0;

  return {
    period: `${year}-${String(month).padStart(2, "0")}`,
    year,
    month,
    blockSummaries,
    restanOver24h: serializeRecord(restanTickets),
    millQueue: {
      avgWaitMinutes,
      recentTrips: serializeRecord(queueTickets),
    },
  };
}

export async function commitMonthlyReconciliation(params: {
  year: number;
  month: number;
  blockIds?: string[];
  committedById: string;
}) {
  const preview = await getReconciliationPreview(params.year, params.month);
  const targetRows = params.blockIds?.length
    ? preview.blockSummaries.filter((r) => params.blockIds?.includes(r.blockId))
    : preview.blockSummaries;

  if (targetRows.length === 0) {
    return {
      ok: false as const,
      status: 422,
      message: "Tidak ada tiket TERVERIFIKASI pada periode ini untuk direkonsiliasi.",
    };
  }

  const startDate = new Date(Date.UTC(params.year, params.month - 1, 1, 0, 0, 0));
  const endDate = new Date(Date.UTC(params.year, params.month, 1, 0, 0, 0));
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    for (const row of targetRows) {
      const extraFeatures: Prisma.InputJsonValue = {
        reconciledFromWeighbridge: true,
        ticketCount: row.ticketCount,
        totalHk: row.totalHk,
        avgActiveHarvesters: row.avgActiveHarvesters,
      };

      await tx.productionRecord.upsert({
        where: {
          blockId_year_month: {
            blockId: row.blockId,
            year: params.year,
            month: params.month,
          },
        },
        update: {
          harvestAreaHa: row.areaHa,
          tbsTon: row.tbsTon,
          bunchCount: row.totalBunches,
          avgBunchWeightKg: row.avgBjrKg,
          extraFeatures,
          sourceType: "MANUAL",
        },
        create: {
          blockId: row.blockId,
          recordedById: params.committedById,
          year: params.year,
          month: params.month,
          harvestAreaHa: row.areaHa,
          tbsTon: row.tbsTon,
          bunchCount: row.totalBunches,
          avgBunchWeightKg: row.avgBjrKg,
          extraFeatures,
          sourceType: "MANUAL",
        },
      });

      await tx.weighTicket.updateMany({
        where: {
          blockId: row.blockId,
          status: "TERVERIFIKASI",
          ticketDate: { gte: startDate, lt: endDate },
        },
        data: { reconciledAt: now },
      });
    }
  });

  return {
    ok: true as const,
    data: {
      committedBlocks: targetRows.length,
      period: preview.period,
    },
  };
}

export async function getActual30DayOperationalAverages() {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [workLogs, tickets] = await Promise.all([
    prisma.harvestWorkLog.findMany({
      where: { attendance: "HADIR", workDate: { gte: since } },
      select: { harvestedKg: true, effectiveHours: true },
    }),
    prisma.weighTicket.findMany({
      where: { status: "TERVERIFIKASI", ticketDate: { gte: since }, nettoKg: { not: null } },
      select: { nettoKg: true },
    }),
  ]);

  const avgHarvesterTonPerDay =
    workLogs.length > 0
      ? Number(
          (
            workLogs.reduce((s, r) => s + decimalToNumber(r.harvestedKg), 0) /
            workLogs.length /
            1000
          ).toFixed(2),
        )
      : null;

  const avgTruckLoadTon =
    tickets.length > 0
      ? Number(
          (
            tickets.reduce((s, t) => s + (t.nettoKg ? decimalToNumber(t.nettoKg) : 0), 0) /
            tickets.length /
            1000
          ).toFixed(2),
        )
      : null;

  return {
    sampleWorkLogs: workLogs.length,
    sampleTickets: tickets.length,
    avgHarvesterTonPerDay,
    avgTruckLoadTon,
  };
}
