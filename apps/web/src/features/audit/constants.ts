export const AUDIT_CATEGORIES = [
  { value: "ALL", label: "Semua" },
  { value: "PRODUCTION", label: "PRODUCTION" },
  { value: "ANOMALY", label: "ANOMALY" },
  { value: "MODEL", label: "MODEL" },
  { value: "FORECAST", label: "FORECAST" },
  { value: "OPERATIONS", label: "OPERATIONS" },
] as const;

export type AuditCategory = (typeof AUDIT_CATEGORIES)[number]["value"];
