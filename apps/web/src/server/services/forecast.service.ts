import { mlClient } from "@/lib/ml-client";
import {
  calculateOperationalRequirements,
  DEFAULT_OPERATIONAL_PARAMS,
  type OperationalFormulaParams,
} from "@/lib/operations-calculator";
import { prisma } from "@/lib/prisma";
import { decimalToNullableNumber, decimalToNumber, serializeRecord } from "@/lib/serialize";
import type { GenerateForecastInput } from "@/schemas/forecast";
import * as forecastRepo from "@/server/repositories/forecast.repository";
import * as modelRepo from "@/server/repositories/model.repository";
import * as opsRepo from "@/server/repositories/operations.repository";

export async function getForecastHistory(limit = 60) {
  const rows = await forecastRepo.listForecastResults(limit);
  return serializeRecord(rows);
}

async function ensureActiveModelAndParam(requestedById: string) {
  let activeModel = await modelRepo.getActiveModelVersion();
  if (!activeModel) {
    activeModel = await prisma.modelVersion.upsert({
      where: { versionTag: "baseline-xgb-v1" },
      update: { isActive: true },
      create: {
        versionTag: "baseline-xgb-v1",
        algorithm: "XGBOOST",
        artifactPath: "baseline",
        featureColumns: [
          "harvestAreaHa",
          "rainfallMm",
          "rainDays",
          "fertilizerKg",
          "monthSin",
          "monthCos",
          "tbsTonLag1",
          "tbsTonLag3",
          "tbsTonRolling3",
          "palmAgeYears",
        ],
        trainStartPeriod: "2023-01",
        trainEndPeriod: "2025-05",
        testStartPeriod: "2025-06",
        testEndPeriod: "2025-12",
        trainRows: 574,
        testRows: 139,
        mae: 3.568,
        rmse: 4.466,
        mape: 3.808,
        r2: 0.9621,
        isActive: true,
        trainedById: requestedById,
      },
    });
  }

  let activeParam = await opsRepo.getActiveOperationalParam();
  if (!activeParam) {
    activeParam = await opsRepo.saveActiveOperationalParam({
      updatedById: requestedById,
      input: {
        name: "Standar Operasional Default",
        ...DEFAULT_OPERATIONAL_PARAMS,
      },
    });
  }

  const formulaParams: OperationalFormulaParams = {
    harvesterCapacityTonPerDay: decimalToNumber(activeParam.harvesterCapacityTonPerDay),
    workingDaysPerMonth: activeParam.workingDaysPerMonth,
    truckCapacityTon: decimalToNumber(activeParam.truckCapacityTon),
    tripsPerTruckPerDay: activeParam.tripsPerTruckPerDay,
    bufferPercent: decimalToNumber(activeParam.bufferPercent),
  };

  return { activeModel, activeParam, formulaParams };
}

async function buildBlockInferenceFeatures(
  block: { id: string; code: string; areaHa: unknown; plantingYear: number },
  targetYear: number,
) {
  const recent = await prisma.productionRecord.findMany({
    where: {
      blockId: block.id,
      OR: [
        { anomalyFlag: { is: null } },
        { anomalyFlag: { is: { status: { not: "REJECTED" } } } },
      ],
    },
    orderBy: [{ year: "desc" }, { month: "desc" }],
    take: 3,
  });

  const tbsValues = recent.map((r) => decimalToNumber(r.tbsTon));
  const lag1 = tbsValues[0] ?? null;
  const rolling3 =
    tbsValues.length > 0
      ? Number((tbsValues.reduce((sum, v) => sum + v, 0) / tbsValues.length).toFixed(2))
      : null;

  const latest = recent[0];
  return {
    blockCode: block.code,
    harvestAreaHa: decimalToNumber(latest?.harvestAreaHa ?? (block.areaHa as number)),
    rainfallMm: decimalToNullableNumber(latest?.rainfallMm) ?? 210,
    rainDays: latest?.rainDays ?? 13,
    fertilizerKg: decimalToNullableNumber(latest?.fertilizerKg) ?? 4000,
    tbsTonLag1: lag1,
    tbsTonRolling3: rolling3,
    extraFeatures: {
      palmAgeYears: Math.max(1, targetYear - block.plantingYear),
    },
  };
}

export async function generateForecasts(params: {
  requestedById: string;
  input: GenerateForecastInput;
}) {
  const targetBlocks =
    params.input.mode === "batch"
      ? await prisma.block.findMany({
          where: { isActive: true },
          orderBy: { code: "asc" },
          take: 30,
        })
      : await prisma.block.findMany({
          where: { id: params.input.blockId, isActive: true },
        });

  if (targetBlocks.length === 0) {
    return {
      ok: false as const,
      status: 404,
      code: "NOT_FOUND",
      message: "Blok aktif tidak ditemukan untuk dijalankan prediksi.",
    };
  }

  const { activeModel, activeParam, formulaParams } =
    await ensureActiveModelAndParam(params.requestedById);

  const generated = [];
  let degradedFallbackCount = 0;

  for (const block of targetBlocks) {
    const blockFeatures = await buildBlockInferenceFeatures(
      block,
      params.input.targetYear,
    );

    const mlResult = await mlClient.predictExplain({
      modelVersionTag: activeModel.versionTag,
      artifactPath: activeModel.artifactPath,
      targetYear: params.input.targetYear,
      targetMonth: params.input.targetMonth,
      block: blockFeatures,
    });

    if (!mlResult.ok) {
      const latestStored = await forecastRepo.findLatestForecastForBlock(block.id);
      if (latestStored) {
        degradedFallbackCount++;
        generated.push(
          serializeRecord({
            ...latestStored,
            isFallback: true,
          }),
        );
        continue;
      }

      if (targetBlocks.length === 1) {
        return {
          ok: false as const,
          status: 503,
          code: "ML_SERVICE_UNAVAILABLE",
          message:
            "Layanan ML sedang cold start/tidak tersedia dan belum ada histori prediksi untuk blok ini.",
        };
      }
      continue;
    }

    const ops = calculateOperationalRequirements(
      mlResult.data.predictedTbsTon,
      formulaParams,
    );

    const saved = await forecastRepo.saveForecastWithShap({
      blockId: block.id,
      modelVersionId: activeModel.id,
      operationalParamId: activeParam.id,
      requestedById: params.requestedById,
      targetYear: params.input.targetYear,
      targetMonth: params.input.targetMonth,
      predictedTbsTon: mlResult.data.predictedTbsTon,
      lowerBoundTon: mlResult.data.lowerBoundTon,
      upperBoundTon: mlResult.data.upperBoundTon,
      requiredHarvesters: ops.requiredHarvesters,
      requiredTrucks: ops.requiredTrucks,
      requiredTripsPerDay: ops.requiredTripsPerDay,
      narrativeSummary: mlResult.data.narrativeSummary,
      isFallback: false,
      shapContributions: mlResult.data.shapContributions,
    });
    generated.push(serializeRecord(saved));
  }

  if (generated.length === 0) {
    return {
      ok: false as const,
      status: 503,
      code: "ML_SERVICE_UNAVAILABLE",
      message: "Layanan ML tidak dapat dijangkau saat menjalankan prediksi batch.",
    };
  }

  return {
    ok: true as const,
    data: {
      forecasts: generated,
      meta: {
        degraded: degradedFallbackCount > 0,
        fallbackCount: degradedFallbackCount,
        fallbackReason:
          degradedFallbackCount > 0 ? "ML_COLD_START_OR_UNAVAILABLE" : null,
      },
    },
  };
}
