export type ModelRow = {
  id: string;
  versionTag: string;
  algorithm: "RANDOM_FOREST" | "XGBOOST";
  trainStartPeriod: string;
  trainEndPeriod: string;
  testStartPeriod: string;
  testEndPeriod: string;
  trainRows: number;
  testRows: number;
  mae: number;
  rmse: number;
  mape: number;
  r2: number;
  isActive: boolean;
  trainedAt: string;
  trainedBy: { name: string; role: string };
};
