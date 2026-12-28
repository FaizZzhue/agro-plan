export type BlockOption = { id: string; code: string; name: string };

export type ShapItem = {
  id: string;
  featureName: string;
  featureLabel: string;
  featureValue: string;
  shapValue: number;
  impactDirection: "POSITIVE" | "NEGATIVE" | "NEUTRAL";
  rank: number;
  plainExplanation: string;
};

export type ForecastRow = {
  id: string;
  targetYear: number;
  targetMonth: number;
  predictedTbsTon: number;
  lowerBoundTon: number | null;
  upperBoundTon: number | null;
  requiredHarvesters: number;
  requiredTrucks: number;
  requiredTripsPerDay: number;
  narrativeSummary: string;
  isFallback: boolean;
  generatedAt: string;
  block: { id: string; code: string; name: string; afdeling: string };
  modelVersion: { versionTag: string; algorithm: string; r2: number; rmse: number };
  shapContributions: ShapItem[];
};

export const SHAP_BAR_COLORS = { positive: "#1b5e3a", negative: "#c2410c" } as const;
