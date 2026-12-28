export type HarvesterRow = { id: string; employeeCode: string; name: string; afdeling: string; phone: string | null; isActive: boolean };
export type TruckRow = { id: string; plateNumber: string; driverName: string; capacityTon: number; standardTareKg: number; isActive: boolean };
export type TariffRow = { id: string; name: string; dailyBasisKg: number; baseDailyWageIdr: number; excessBonusPerKgIdr: number; looseFruitBonusPerKgIdr: number; varianceAlertPct: number; tareDeviationAlertKg: number; isActive: boolean };
export type MasterOpsData = { harvesters: HarvesterRow[]; trucks: TruckRow[]; activeTariff: TariffRow | null };

export type TariffFormState = {
  name: string;
  dailyBasisKg: string;
  baseDailyWageIdr: string;
  excessBonusPerKgIdr: string;
  looseFruitBonusPerKgIdr: string;
  varianceAlertPct: string;
  tareDeviationAlertKg: string;
};

export const DEFAULT_TARIFF_FORM: TariffFormState = {
  name: "Tarif Ilustratif Simulasi Kebun 2026", dailyBasisKg: "1000", baseDailyWageIdr: "145000",
  excessBonusPerKgIdr: "160", looseFruitBonusPerKgIdr: "350", varianceAlertPct: "5", tareDeviationAlertKg: "250",
};

export const toTariffForm = (a: TariffRow): TariffFormState => ({
  name: a.name, dailyBasisKg: String(a.dailyBasisKg), baseDailyWageIdr: String(a.baseDailyWageIdr),
  excessBonusPerKgIdr: String(a.excessBonusPerKgIdr), looseFruitBonusPerKgIdr: String(a.looseFruitBonusPerKgIdr),
  varianceAlertPct: String(a.varianceAlertPct), tareDeviationAlertKg: String(a.tareDeviationAlertKg),
});
