import type { AttendanceStatus } from "@prisma/client";

export type WorkLogTariffParams = {
  dailyBasisKg: number;
  baseDailyWageIdr: number;
  excessBonusPerKgIdr: number;
  looseFruitBonusPerKgIdr: number;
};

export type WorkLogCalcInput = {
  attendance: AttendanceStatus;
  startTime?: string | null;
  endTime?: string | null;
  breakMinutes: number;
  harvestedKg: number;
  looseFruitKg: number;
  tariff: WorkLogTariffParams;
};

export type WorkLogCalcResult = {
  effectiveHours: number;
  harvestedKg: number;
  looseFruitKg: number;
  basisKg: number;
  excessBasisKg: number;
  productivityKgPerHour: number;
  estimatedWageIdr: number;
};

function round2(value: number): number {
  return Number(value.toFixed(2));
}

function parseMinutesOfDay(hhmm: string | null | undefined): number | null {
  if (!hhmm) return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  if (hours < 0 || hours > 23 || mins < 0 || mins > 59) return null;
  return hours * 60 + mins;
}

export function calculateWorkLogMetrics(
  input: WorkLogCalcInput,
): WorkLogCalcResult {
  const basisKg = round2(Math.max(0, input.tariff.dailyBasisKg));

  if (input.attendance !== "HADIR") {
    return {
      effectiveHours: 0,
      harvestedKg: 0,
      looseFruitKg: 0,
      basisKg,
      excessBasisKg: 0,
      productivityKgPerHour: 0,
      estimatedWageIdr: 0,
    };
  }

  const startMin = parseMinutesOfDay(input.startTime);
  const endMin = parseMinutesOfDay(input.endTime);
  let effectiveMinutes = 0;
  if (startMin !== null && endMin !== null && endMin > startMin) {
    effectiveMinutes = Math.max(0, endMin - startMin - Math.max(0, input.breakMinutes));
  }

  const effectiveHours = round2(effectiveMinutes / 60);
  const harvestedKg = round2(Math.max(0, input.harvestedKg));
  const looseFruitKg = round2(Math.max(0, input.looseFruitKg));
  const excessBasisKg = round2(Math.max(0, harvestedKg - basisKg));
  const productivityKgPerHour =
    effectiveHours > 0 ? round2(harvestedKg / effectiveHours) : 0;

  const estimatedWageIdr = round2(
    input.tariff.baseDailyWageIdr +
      excessBasisKg * input.tariff.excessBonusPerKgIdr +
      looseFruitKg * input.tariff.looseFruitBonusPerKgIdr,
  );

  return {
    effectiveHours,
    harvestedKg,
    looseFruitKg,
    basisKg,
    excessBasisKg,
    productivityKgPerHour,
    estimatedWageIdr,
  };
}
