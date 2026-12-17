import type { DataSourceType, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreateProductionInput } from "@/schemas/production";

export type ProductionListFilter = {
  blockId?: string;
  year?: number;
  limit?: number;
};

export async function listProductionRecords(filter: ProductionListFilter) {
  return prisma.productionRecord.findMany({
    where: {
      ...(filter.blockId ? { blockId: filter.blockId } : {}),
      ...(filter.year ? { year: filter.year } : {}),
    },
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true } },
      recordedBy: { select: { id: true, name: true } },
      anomalyFlag: {
        select: {
          id: true,
          severity: true,
          status: true,
          anomalyScore: true,
          reasonSummary: true,
        },
      },
    },
    orderBy: [{ year: "desc" }, { month: "desc" }, { createdAt: "desc" }],
    take: filter.limit ?? 100,
  });
}

export async function upsertProductionRecord(params: {
  blockId: string;
  recordedById: string;
  input: CreateProductionInput;
  sourceType: DataSourceType;
  sourceFilePath?: string | null;
}) {
  const { blockId, recordedById, input, sourceType, sourceFilePath } = params;
  const extraJson = (input.extraFeatures ?? undefined) as
    | Prisma.InputJsonValue
    | undefined;

  return prisma.productionRecord.upsert({
    where: {
      blockId_year_month: {
        blockId,
        year: input.year,
        month: input.month,
      },
    },
    update: {
      harvestAreaHa: input.harvestAreaHa,
      tbsTon: input.tbsTon,
      bunchCount: input.bunchCount ?? null,
      avgBunchWeightKg: input.avgBunchWeightKg ?? null,
      rainfallMm: input.rainfallMm ?? null,
      rainDays: input.rainDays ?? null,
      fertilizerKg: input.fertilizerKg ?? null,
      ...(extraJson !== undefined ? { extraFeatures: extraJson } : {}),
      sourceType,
      ...(sourceFilePath !== undefined ? { sourceFilePath } : {}),
    },
    create: {
      blockId,
      recordedById,
      year: input.year,
      month: input.month,
      harvestAreaHa: input.harvestAreaHa,
      tbsTon: input.tbsTon,
      bunchCount: input.bunchCount ?? null,
      avgBunchWeightKg: input.avgBunchWeightKg ?? null,
      rainfallMm: input.rainfallMm ?? null,
      rainDays: input.rainDays ?? null,
      fertilizerKg: input.fertilizerKg ?? null,
      ...(extraJson !== undefined ? { extraFeatures: extraJson } : {}),
      sourceType,
      sourceFilePath: sourceFilePath ?? null,
    },
  });
}

export async function listRecordsForAnomalyScan(limit = 1000) {
  return prisma.productionRecord.findMany({
    include: {
      block: { select: { code: true } },
    },
    orderBy: [{ year: "asc" }, { month: "asc" }],
    take: limit,
  });
}
