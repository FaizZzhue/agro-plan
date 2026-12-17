import { mlClient } from "@/lib/ml-client";
import { prisma } from "@/lib/prisma";
import {
  decimalToNullableNumber,
  decimalToNumber,
  serializeRecord,
} from "@/lib/serialize";
import * as modelRepo from "@/server/repositories/model.repository";

export async function getModelVersions() {
  const models = await modelRepo.listModelVersions();
  return serializeRecord(models);
}

export async function triggerModelTraining(params: {
  trainedById: string;
  trainRatio: number;
}) {
  // Exclude REJECTED anomalies from training per docs/PRD.md
  const cleanRecords = await prisma.productionRecord.findMany({
    where: {
      OR: [
        { anomalyFlag: { is: null } },
        { anomalyFlag: { is: { status: { not: "REJECTED" } } } },
      ],
    },
    include: {
      block: { select: { code: true, plantingYear: true } },
    },
    orderBy: [{ year: "asc" }, { month: "asc" }],
    take: 5000,
  });

  if (cleanRecords.length < 24) {
    return {
      ok: false as const,
      status: 422,
      code: "INSUFFICIENT_TRAINING_DATA",
      message: `Minimal 24 catatan produksi bersih diperlukan untuk pelatihan (saat ini: ${cleanRecords.length}).`,
    };
  }

  const mlResult = await mlClient.trainModels({
    trainRatio: params.trainRatio,
    targetColumn: "tbsTon",
    artifactPrefix: "models",
    records: cleanRecords.map((row) => {
      const existingExtra =
        row.extraFeatures && typeof row.extraFeatures === "object"
          ? (row.extraFeatures as Record<string, unknown>)
          : {};
      return {
        blockCode: row.block.code,
        year: row.year,
        month: row.month,
        harvestAreaHa: decimalToNumber(row.harvestAreaHa),
        tbsTon: decimalToNumber(row.tbsTon),
        bunchCount: row.bunchCount,
        avgBunchWeightKg: decimalToNullableNumber(row.avgBunchWeightKg),
        rainfallMm: decimalToNullableNumber(row.rainfallMm),
        rainDays: row.rainDays,
        fertilizerKg: decimalToNullableNumber(row.fertilizerKg),
        extraFeatures: {
          palmAgeYears: Math.max(1, row.year - row.block.plantingYear),
          ...existingExtra,
        },
      };
    }),
  });

  if (!mlResult.ok) {
    return {
      ok: false as const,
      status: mlResult.status,
      code: mlResult.code,
      message: mlResult.message,
    };
  }

  const existingActive = await modelRepo.getActiveModelVersion();
  const saved = await modelRepo.createModelVersions({
    trainedById: params.trainedById,
    featureColumns: mlResult.data.featureColumns,
    split: mlResult.data.split,
    recommendedAlgorithm: mlResult.data.recommendedAlgorithm,
    models: mlResult.data.models,
    activateRecommended: !existingActive,
  });

  return {
    ok: true as const,
    data: {
      recommendedAlgorithm: mlResult.data.recommendedAlgorithm,
      split: mlResult.data.split,
      models: serializeRecord(saved),
    },
  };
}

export async function setActiveModel(modelId: string) {
  const activated = await modelRepo.activateModelVersion(modelId);
  if (!activated) return null;
  return serializeRecord(activated);
}
