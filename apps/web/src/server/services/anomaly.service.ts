import { mlClient } from "@/lib/ml-client";
import {
  decimalToNullableNumber,
  decimalToNumber,
  serializeRecord,
} from "@/lib/serialize";
import type { ReviewAnomalyInput } from "@/schemas/anomaly";
import * as anomalyRepo from "@/server/repositories/anomaly.repository";
import * as productionRepo from "@/server/repositories/production.repository";

export type AnomalyScanSummary = {
  status: "COMPLETED" | "INSUFFICIENT_DATA" | "PENDING_ML_UNAVAILABLE";
  totalEvaluated: number;
  flaggedCount: number;
  message: string;
};

export async function getAnomalies(filter: anomalyRepo.AnomalyListFilter) {
  const flags = await anomalyRepo.listAnomalyFlags(filter);
  return serializeRecord(flags);
}

export async function runAnomalyDetectionScan(
  contamination = 0.08,
): Promise<AnomalyScanSummary> {
  const records = await productionRepo.listRecordsForAnomalyScan(1000);
  if (records.length < 10) {
    return {
      status: "INSUFFICIENT_DATA",
      totalEvaluated: records.length,
      flaggedCount: 0,
      message:
        "Minimal 10 catatan produksi diperlukan untuk pemindaian Isolation Forest.",
    };
  }

  const mlPayload = {
    contamination,
    records: records.map((row) => ({
      recordId: row.id,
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
      extraFeatures:
        row.extraFeatures && typeof row.extraFeatures === "object"
          ? row.extraFeatures
          : {},
    })),
  };

  const result = await mlClient.detectAnomalies(mlPayload);
  if (!result.ok) {
    return {
      status: "PENDING_ML_UNAVAILABLE",
      totalEvaluated: records.length,
      flaggedCount: 0,
      message:
        "Data tersimpan aman, namun pemeriksaan anomali tertunda karena layanan ML sedang tidak aktif/cold start.",
    };
  }

  const savedCount = await anomalyRepo.upsertDetectedAnomalies(
    result.data.anomalies,
  );
  return {
    status: "COMPLETED",
    totalEvaluated: result.data.totalEvaluated,
    flaggedCount: savedCount,
    message: `Pemindaian selesai: ${savedCount} catatan ditandai dari ${result.data.totalEvaluated} data.`,
  };
}

export async function reviewAnomaly(params: {
  flagId: string;
  reviewerId: string;
  input: ReviewAnomalyInput;
}) {
  const updated = await anomalyRepo.reviewAnomalyFlag({
    flagId: params.flagId,
    reviewerId: params.reviewerId,
    status: params.input.status,
    reviewNote: params.input.reviewNote,
    correctedTbsTon: params.input.correctedTbsTon,
  });

  if (!updated) {
    return null;
  }
  return serializeRecord(updated);
}
