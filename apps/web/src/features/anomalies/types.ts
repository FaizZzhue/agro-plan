export type AnomalyFlagRow = {
  id: string;
  anomalyScore: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  status: "OPEN" | "CONFIRMED_VALID" | "REJECTED";
  reasonSummary: string;
  reviewNote: string | null;
  productionRecord: {
    id: string;
    year: number;
    month: number;
    harvestAreaHa: number;
    tbsTon: number;
    block: { code: string; name: string; afdeling: string };
  };
  reviewedBy: { name: string; role: string } | null;
};

export const ANOMALY_STATUS_OPTIONS = [
  { value: "ALL", label: "Semua" },
  { value: "OPEN", label: "OPEN" },
  { value: "CONFIRMED_VALID", label: "CONFIRMED_VALID" },
  { value: "REJECTED", label: "REJECTED" },
] as const;

export type AnomalyStatusFilter = (typeof ANOMALY_STATUS_OPTIONS)[number]["value"];
