import { serializeRecord } from "@/lib/serialize";
import type { CreateProductionInput } from "@/schemas/production";
import * as blockRepo from "@/server/repositories/block.repository";
import * as productionRepo from "@/server/repositories/production.repository";
import {
  runAnomalyDetectionScan,
  type AnomalyScanSummary,
} from "@/server/services/anomaly.service";
import {
  parseFlexibleProductionCsv,
  type CsvRejectedRow,
} from "@/server/services/csv-parser";

export async function getProductionRecords(
  filter: productionRepo.ProductionListFilter,
) {
  const rows = await productionRepo.listProductionRecords(filter);
  return serializeRecord(rows);
}

export async function saveManualProduction(params: {
  recordedById: string;
  input: CreateProductionInput;
}) {
  const code = params.input.blockCode.trim().toUpperCase();
  const block = await blockRepo.findBlockByCode(code);
  if (!block || !block.isActive) {
    return {
      ok: false as const,
      status: 404,
      code: "NOT_FOUND",
      message: `Blok '${code}' tidak ditemukan atau tidak aktif.`,
    };
  }

  const saved = await productionRepo.upsertProductionRecord({
    blockId: block.id,
    recordedById: params.recordedById,
    input: { ...params.input, blockCode: code },
    sourceType: "MANUAL",
  });

  const anomalyScan = await runAnomalyDetectionScan();
  return {
    ok: true as const,
    data: {
      record: serializeRecord(saved),
      anomalyScan,
    },
  };
}

export type CsvImportResult = {
  savedCount: number;
  rejectedCount: number;
  rejectedRows: CsvRejectedRow[];
  detectedExtraColumns: string[];
  anomalyScan: AnomalyScanSummary;
};

export async function importProductionCsv(params: {
  recordedById: string;
  csvText: string;
  fileName?: string;
}): Promise<CsvImportResult> {
  const parsed = parseFlexibleProductionCsv(params.csvText);
  const blocks = await blockRepo.listBlocks({ includeInactive: false });
  const blockMap = new Map(blocks.map((block) => [block.code.toUpperCase(), block.id]));

  const rejectedRows: CsvRejectedRow[] = [...parsed.rejectedRows];
  const entriesToSave: productionRepo.ProductionUpsertEntry[] = [];

  for (const row of parsed.validRows) {
    const code = row.data.blockCode.trim().toUpperCase();
    const blockId = blockMap.get(code);
    if (!blockId) {
      rejectedRows.push({
        lineNumber: row.lineNumber,
        blockCode: code,
        reason: `Kode blok '${code}' belum terdaftar di Master Blok.`,
      });
      continue;
    }

    entriesToSave.push({
      blockId,
      recordedById: params.recordedById,
      input: { ...row.data, blockCode: code },
      sourceType: "CSV",
      sourceFilePath: params.fileName ? `csv-uploads/${params.fileName}` : null,
    });
  }

  const savedCount =
    await productionRepo.upsertProductionRecordsBatch(entriesToSave);

  const anomalyScan: AnomalyScanSummary =
    savedCount > 0
      ? await runAnomalyDetectionScan()
      : {
          status: "INSUFFICIENT_DATA",
          totalEvaluated: 0,
          flaggedCount: 0,
          message: "Tidak ada baris valid yang tersimpan untuk dipindai.",
        };

  return {
    savedCount,
    rejectedCount: rejectedRows.length,
    rejectedRows,
    detectedExtraColumns: parsed.detectedExtraColumns,
    anomalyScan,
  };
}
