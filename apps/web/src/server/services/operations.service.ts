import {
  DEFAULT_OPERATIONAL_PARAMS,
  type OperationalFormulaParams,
} from "@/lib/operations-calculator";
import { prisma } from "@/lib/prisma";
import { decimalToNumber, serializeRecord } from "@/lib/serialize";
import type { OperationalParamInput } from "@/schemas/operations";
import * as opsRepo from "@/server/repositories/operations.repository";

function classifyPalmAgeGroup(ageYears: number): string {
  if (ageYears < 7) return "Muda (<7 thn)";
  if (ageYears <= 14) return "Prima (7–14 thn)";
  return "Dewasa/Tua (>14 thn)";
}

export async function getOperationsOverview() {
  const [activeParam, paramHistory, blocks, forecasts, productions] =
    await Promise.all([
      opsRepo.getActiveOperationalParam(),
      opsRepo.listOperationalParams(),
      prisma.block.findMany({
        where: { isActive: true },
        orderBy: { code: "asc" },
      }),
      prisma.forecastResult.findMany({
        include: {
          block: { select: { id: true, code: true, name: true, afdeling: true } },
        },
        orderBy: { generatedAt: "desc" },
        take: 150,
      }),
      prisma.productionRecord.findMany({
        where: {
          OR: [
            { anomalyFlag: { is: null } },
            { anomalyFlag: { is: { status: { not: "REJECTED" } } } },
          ],
        },
        include: {
          block: {
            select: {
              id: true,
              code: true,
              name: true,
              afdeling: true,
              areaHa: true,
              plantingYear: true,
            },
          },
        },
        orderBy: [{ year: "desc" }, { month: "desc" }],
        take: 1000,
      }),
    ]);

  const effectiveParams: OperationalFormulaParams = activeParam
    ? {
        harvesterCapacityTonPerDay: decimalToNumber(
          activeParam.harvesterCapacityTonPerDay,
        ),
        workingDaysPerMonth: activeParam.workingDaysPerMonth,
        truckCapacityTon: decimalToNumber(activeParam.truckCapacityTon),
        tripsPerTruckPerDay: activeParam.tripsPerTruckPerDay,
        bufferPercent: decimalToNumber(activeParam.bufferPercent),
      }
    : DEFAULT_OPERATIONAL_PARAMS;

  // Latest forecast per active block for calculator
  const latestForecastByBlock = new Map<
    string,
    {
      blockId: string;
      blockCode: string;
      blockName: string;
      afdeling: string;
      targetPeriod: string;
      predictedTbsTon: number;
    }
  >();
  for (const f of forecasts) {
    if (!latestForecastByBlock.has(f.blockId)) {
      latestForecastByBlock.set(f.blockId, {
        blockId: f.blockId,
        blockCode: f.block.code,
        blockName: f.block.name,
        afdeling: f.block.afdeling,
        targetPeriod: `${f.targetYear}-${String(f.targetMonth).padStart(2, "0")}`,
        predictedTbsTon: decimalToNumber(f.predictedTbsTon),
      });
    }
  }

  // Forecast vs Actual comparison where actual ProductionRecord exists
  const actualMap = new Map<string, number>();
  for (const p of productions) {
    actualMap.set(
      `${p.blockId}-${p.year}-${p.month}`,
      decimalToNumber(p.tbsTon),
    );
  }
  const forecastVsActual = forecasts
    .map((f) => {
      const actual = actualMap.get(`${f.blockId}-${f.targetYear}-${f.targetMonth}`);
      if (actual === undefined) return null;
      const predicted = decimalToNumber(f.predictedTbsTon);
      const diffTon = Number((predicted - actual).toFixed(2));
      const errorPct =
        actual > 0
          ? Number(((Math.abs(predicted - actual) / actual) * 100).toFixed(2))
          : 0;
      return {
        id: f.id,
        blockCode: f.block.code,
        period: `${f.targetYear}-${String(f.targetMonth).padStart(2, "0")}`,
        predictedTon: predicted,
        actualTon: actual,
        diffTon,
        errorPct,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .slice(0, 24);

  // Cross-block productivity (ton/ha) & palm age grouping
  const blockAgg = new Map<
    string,
    {
      blockCode: string;
      blockName: string;
      afdeling: string;
      plantingYear: number;
      totalTon: number;
      totalArea: number;
      months: number;
    }
  >();
  for (const p of productions) {
    const entry = blockAgg.get(p.blockId) ?? {
      blockCode: p.block.code,
      blockName: p.block.name,
      afdeling: p.block.afdeling,
      plantingYear: p.block.plantingYear,
      totalTon: 0,
      totalArea: 0,
      months: 0,
    };
    entry.totalTon += decimalToNumber(p.tbsTon);
    entry.totalArea += decimalToNumber(p.harvestAreaHa);
    entry.months += 1;
    blockAgg.set(p.blockId, entry);
  }

  const currentYear = new Date().getFullYear();
  const rawProductivity = Array.from(blockAgg.values()).map((item) => {
    const avgYieldPerHa =
      item.totalArea > 0
        ? Number((item.totalTon / item.totalArea).toFixed(2))
        : 0;
    const ageYears = Math.max(1, currentYear - item.plantingYear);
    return {
      blockCode: item.blockCode,
      blockName: item.blockName,
      afdeling: item.afdeling,
      palmAgeYears: ageYears,
      ageGroup: classifyPalmAgeGroup(ageYears),
      avgYieldPerHa,
      monthsRecorded: item.months,
    };
  });

  const estateAvgYieldPerHa =
    rawProductivity.length > 0
      ? Number(
          (
            rawProductivity.reduce((sum, item) => sum + item.avgYieldPerHa, 0) /
            rawProductivity.length
          ).toFixed(2),
        )
      : 0;

  const blockProductivity = rawProductivity
    .map((item) => ({
      ...item,
      belowEstateAverage: item.avgYieldPerHa < estateAvgYieldPerHa,
    }))
    .sort((a, b) => b.avgYieldPerHa - a.avgYieldPerHa);

  return {
    activeParam: activeParam ? serializeRecord(activeParam) : null,
    effectiveParams,
    paramHistory: serializeRecord(paramHistory),
    activeBlockCount: blocks.length,
    blockForecasts: Array.from(latestForecastByBlock.values()),
    forecastVsActual,
    estateAvgYieldPerHa,
    blockProductivity,
  };
}

export async function updateOperationalParam(params: {
  updatedById: string;
  input: OperationalParamInput;
}) {
  const saved = await opsRepo.saveActiveOperationalParam(params);
  return serializeRecord(saved);
}
