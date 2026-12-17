import type { ModelAlgorithm, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function listModelVersions() {
  return prisma.modelVersion.findMany({
    include: {
      trainedBy: { select: { id: true, name: true, role: true } },
    },
    orderBy: [{ isActive: "desc" }, { trainedAt: "desc" }],
    take: 50,
  });
}

export async function getActiveModelVersion() {
  return prisma.modelVersion.findFirst({
    where: { isActive: true },
    orderBy: { trainedAt: "desc" },
  });
}

export async function createModelVersions(params: {
  trainedById: string;
  featureColumns: string[];
  split: {
    trainStartPeriod: string;
    trainEndPeriod: string;
    testStartPeriod: string;
    testEndPeriod: string;
    trainRows: number;
    testRows: number;
  };
  recommendedAlgorithm: ModelAlgorithm;
  models: Array<{
    versionTag: string;
    algorithm: ModelAlgorithm;
    artifactPath: string;
    metrics: { mae: number; rmse: number; mape: number; r2: number };
  }>;
  activateRecommended: boolean;
}) {
  return prisma.$transaction(async (tx) => {
    if (params.activateRecommended) {
      await tx.modelVersion.updateMany({
        where: { isActive: true },
        data: { isActive: false },
      });
    }

    const created = [];
    for (const item of params.models) {
      const saved = await tx.modelVersion.create({
        data: {
          versionTag: item.versionTag,
          algorithm: item.algorithm,
          artifactPath: item.artifactPath,
          featureColumns: params.featureColumns as Prisma.InputJsonValue,
          trainStartPeriod: params.split.trainStartPeriod,
          trainEndPeriod: params.split.trainEndPeriod,
          testStartPeriod: params.split.testStartPeriod,
          testEndPeriod: params.split.testEndPeriod,
          trainRows: params.split.trainRows,
          testRows: params.split.testRows,
          mae: item.metrics.mae,
          rmse: item.metrics.rmse,
          mape: item.metrics.mape,
          r2: item.metrics.r2,
          isActive:
            params.activateRecommended &&
            item.algorithm === params.recommendedAlgorithm,
          trainedById: params.trainedById,
        },
      });
      created.push(saved);
    }

    return created;
  });
}

export async function activateModelVersion(modelId: string) {
  return prisma.$transaction(async (tx) => {
    const target = await tx.modelVersion.findUnique({ where: { id: modelId } });
    if (!target) return null;

    await tx.modelVersion.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });

    return tx.modelVersion.update({
      where: { id: modelId },
      data: { isActive: true },
    });
  });
}
