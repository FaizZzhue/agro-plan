export type OperationalFormulaParams = {
  harvesterCapacityTonPerDay: number;
  workingDaysPerMonth: number;
  truckCapacityTon: number;
  tripsPerTruckPerDay: number;
  bufferPercent: number;
};

export type OperationalRequirement = {
  dailyTbsTon: number;
  requiredHarvesters: number;
  requiredTripsPerDay: number;
  requiredTrucks: number;
};

export const DEFAULT_OPERATIONAL_PARAMS: OperationalFormulaParams = {
  harvesterCapacityTonPerDay: 1.5,
  workingDaysPerMonth: 24,
  truckCapacityTon: 7.0,
  tripsPerTruckPerDay: 3,
  bufferPercent: 10,
};

/**
 * Deterministic operational resource calculation shared between server
 * persistence (ForecastResult) and live client-side calculator in /operations.
 */
export function calculateOperationalRequirements(
  predictedTbsTon: number,
  params: OperationalFormulaParams,
): OperationalRequirement {
  const safeTbs = Math.max(0, predictedTbsTon);
  const workingDays = Math.max(1, params.workingDaysPerMonth);
  const harvesterCap = Math.max(0.1, params.harvesterCapacityTonPerDay);
  const truckCap = Math.max(0.5, params.truckCapacityTon);
  const tripsPerTruck = Math.max(1, params.tripsPerTruckPerDay);
  const bufferMultiplier = 1 + Math.max(0, params.bufferPercent) / 100;

  const dailyTbsTon = Number((safeTbs / workingDays).toFixed(2));
  const requiredHarvesters =
    safeTbs === 0
      ? 0
      : Math.ceil((dailyTbsTon / harvesterCap) * bufferMultiplier);
  const requiredTripsPerDay =
    safeTbs === 0 ? 0 : Math.ceil((dailyTbsTon / truckCap) * bufferMultiplier);
  const requiredTrucks =
    requiredTripsPerDay === 0
      ? 0
      : Math.ceil(requiredTripsPerDay / tripsPerTruck);

  return {
    dailyTbsTon,
    requiredHarvesters,
    requiredTripsPerDay,
    requiredTrucks,
  };
}
