export type ProductionRow = {
  id: string;
  year: number;
  month: number;
  harvestAreaHa: number;
  tbsTon: number;
  rainfallMm: number | null;
  sourceType: "MANUAL" | "CSV";
  block: { code: string; name: string; afdeling: string };
  anomalyFlag: { severity: "LOW" | "MEDIUM" | "HIGH"; status: "OPEN" | "CONFIRMED_VALID" | "REJECTED" } | null;
};

export type ImportSummary = {
  savedCount: number;
  rejectedCount: number;
  rejectedRows: Array<{ lineNumber: number; blockCode: string; reason: string }>;
  detectedExtraColumns: string[];
  anomalyScan: { status: "COMPLETED" | "INSUFFICIENT_DATA" | "PENDING_ML_UNAVAILABLE"; flaggedCount: number; message: string };
};

export type ManualProductionForm = {
  blockCode: string;
  year: string;
  month: string;
  harvestAreaHa: string;
  tbsTon: string;
  rainfallMm: string;
  fertilizerKg: string;
};

export const DEFAULT_MANUAL_FORM: ManualProductionForm = {
  blockCode: "AFD1-B01", year: "2025", month: "10", harvestAreaHa: "42.50", tbsTon: "86.40", rainfallMm: "215", fertilizerKg: "4200",
};
