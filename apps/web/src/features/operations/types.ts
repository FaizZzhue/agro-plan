import type { OperationalFormulaParams } from "@/lib/operations-calculator";

export type ForecastVsActualRow = {
  id: string;
  blockCode: string;
  period: string;
  predictedTon: number;
  actualTon: number;
  diffTon: number;
  errorPct: number;
};

export type ProductivityRow = {
  blockCode: string;
  blockName: string;
  afdeling: string;
  palmAgeYears: number;
  ageGroup: string;
  avgYieldPerHa: number;
  monthsRecorded: number;
  belowEstateAverage: boolean;
};

export type BlockForecastItem = {
  blockId: string;
  blockCode: string;
  blockName: string;
  afdeling: string;
  targetPeriod: string;
  predictedTbsTon: number;
};

export type OperationsData = {
  effectiveParams: OperationalFormulaParams;
  activeParam: { name: string } | null;
  blockForecasts: BlockForecastItem[];
  forecastVsActual: ForecastVsActualRow[];
  estateAvgYieldPerHa: number;
  blockProductivity: ProductivityRow[];
};

export type Actuals30Day = {
  sampleWorkLogs: number;
  sampleTickets: number;
  avgHarvesterTonPerDay: number | null;
  avgTruckLoadTon: number | null;
};

export type ComputedPlanRow = BlockForecastItem & {
  dailyTbsTon: number;
  requiredHarvesters: number;
  requiredTripsPerDay: number;
  requiredTrucks: number;
};

export function exportPlanCsv(rows: readonly ComputedPlanRow[]) {
  if (rows.length === 0) return;
  const header = "block_code,afdeling,target_period,predicted_tbs_ton,daily_tbs_ton,required_harvesters,required_trips_per_day,required_trucks";
  const lines = rows.map((r) => [r.blockCode, r.afdeling, r.targetPeriod, r.predictedTbsTon.toFixed(2), r.dailyTbsTon.toFixed(2), r.requiredHarvesters, r.requiredTripsPerDay, r.requiredTrucks].join(","));
  const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "agroplan-rencana-pemanen-armada.csv";
  link.click();
  URL.revokeObjectURL(url);
}
