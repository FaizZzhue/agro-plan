import type { ShapDirection } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function listForecastResults(limit = 60) {
  return prisma.forecastResult.findMany({
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true, areaHa: true } },
      modelVersion: { select: { id: true, versionTag: true, algorithm: true, r2: true, rmse: true } },
      shapContributions: { orderBy: { rank: "asc" } },
    },
    orderBy: [{ generatedAt: "desc" }],
    take: limit,
  });
}

export async function findLatestForecastForBlock(blockId: string) {
  return prisma.forecastResult.findFirst({
    where: { blockId },
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true, areaHa: true } },
      modelVersion: { select: { id: true, versionTag: true, algorithm: true, r2: true, rmse: true } },
      shapContributions: { orderBy: { rank: "asc" } },
    },
    orderBy: { generatedAt: "desc" },
  });
}

export async function saveForecastWithShap(params: {
  blockId: string;
  modelVersionId: string;
  operationalParamId: string;
  requestedById: string;
  targetYear: number;
  targetMonth: number;
  predictedTbsTon: number;
  lowerBoundTon: number | null;
  upperBoundTon: number | null;
  requiredHarvesters: number;
  requiredTrucks: number;
  requiredTripsPerDay: number;
  narrativeSummary: string;
  isFallback: boolean;
  shapContributions: Array<{
    featureName: string;
    featureLabel: string;
    featureValue: string;
    shapValue: number;
    impactDirection: ShapDirection;
    rank: number;
    plainExplanation: string;
  }>;
}) {
  return prisma.forecastResult.create({
    data: {
      blockId: params.blockId,
      modelVersionId: params.modelVersionId,
      operationalParamId: params.operationalParamId,
      requestedById: params.requestedById,
      targetYear: params.targetYear,
      targetMonth: params.targetMonth,
      predictedTbsTon: params.predictedTbsTon,
      lowerBoundTon: params.lowerBoundTon,
      upperBoundTon: params.upperBoundTon,
      requiredHarvesters: params.requiredHarvesters,
      requiredTrucks: params.requiredTrucks,
      requiredTripsPerDay: params.requiredTripsPerDay,
      narrativeSummary: params.narrativeSummary,
      isFallback: params.isFallback,
      shapContributions: {
        create: params.shapContributions,
      },
    },
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true, areaHa: true } },
      modelVersion: { select: { id: true, versionTag: true, algorithm: true, r2: true, rmse: true } },
      shapContributions: { orderBy: { rank: "asc" } },
    },
  });
}
