import {
  CreateProductionSchema,
  type CreateProductionInput,
} from "@/schemas/production";

const CORE_COLUMN_ALIASES: Record<string, keyof CreateProductionInput> = {
  block_code: "blockCode",
  blockcode: "blockCode",
  year: "year",
  month: "month",
  harvest_area_ha: "harvestAreaHa",
  harvestareaha: "harvestAreaHa",
  tbs_ton: "tbsTon",
  tbston: "tbsTon",
  bunch_count: "bunchCount",
  bunchcount: "bunchCount",
  avg_bunch_weight_kg: "avgBunchWeightKg",
  avgbunchweightkg: "avgBunchWeightKg",
  rainfall_mm: "rainfallMm",
  rainfallmm: "rainfallMm",
  rain_days: "rainDays",
  raindays: "rainDays",
  fertilizer_kg: "fertilizerKg",
  fertilizerkg: "fertilizerKg",
};

export type CsvRejectedRow = {
  lineNumber: number;
  blockCode: string;
  reason: string;
};

export type CsvParsedBatch = {
  validRows: Array<{ lineNumber: number; data: CreateProductionInput }>;
  rejectedRows: CsvRejectedRow[];
  detectedExtraColumns: string[];
};

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function coerceExtraValue(raw: string): string | number {
  if (raw === "") return "";
  const asNum = Number(raw);
  return Number.isFinite(asNum) ? asNum : raw;
}

export function parseFlexibleProductionCsv(csvText: string): CsvParsedBatch {
  const cleaned = csvText.replace(/^\uFEFF/, "").trim();
  if (!cleaned) {
    return { validRows: [], rejectedRows: [], detectedExtraColumns: [] };
  }

  const lines = cleaned.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    return {
      validRows: [],
      rejectedRows: [
        { lineNumber: 1, blockCode: "-", reason: "CSV harus berisi header dan minimal 1 baris data." },
      ],
      detectedExtraColumns: [],
    };
  }

  const rawHeaders = parseCsvLine(lines[0] ?? "");
  const extraColumnSet = new Set<string>();
  const validRows: Array<{ lineNumber: number; data: CreateProductionInput }> = [];
  const rejectedRows: CsvRejectedRow[] = [];

  for (let idx = 1; idx < lines.length; idx++) {
    const lineNumber = idx + 1;
    const values = parseCsvLine(lines[idx] ?? "");
    const corePayload: Record<string, unknown> = {};
    const extraFeatures: Record<string, unknown> = {};

    rawHeaders.forEach((header, colIdx) => {
      const normalized = header.trim().toLowerCase();
      const cellValue = values[colIdx] ?? "";
      const mappedKey = CORE_COLUMN_ALIASES[normalized];
      if (mappedKey) {
        corePayload[mappedKey] = cellValue;
      } else if (header.trim() && cellValue !== "") {
        extraColumnSet.add(header.trim());
        extraFeatures[header.trim()] = coerceExtraValue(cellValue);
      }
    });

    if (Object.keys(extraFeatures).length > 0) {
      corePayload.extraFeatures = extraFeatures;
    }

    const parsed = CreateProductionSchema.safeParse(corePayload);
    if (!parsed.success) {
      const reason = parsed.error.issues
        .map((issue) => `${issue.path.join(".") || "baris"}: ${issue.message}`)
        .join("; ");
      rejectedRows.push({
        lineNumber,
        blockCode: String(corePayload.blockCode ?? "-"),
        reason,
      });
      continue;
    }

    validRows.push({ lineNumber, data: parsed.data });
  }

  return {
    validRows,
    rejectedRows,
    detectedExtraColumns: Array.from(extraColumnSet),
  };
}
