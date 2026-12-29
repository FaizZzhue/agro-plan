import assert from "node:assert/strict";
import test from "node:test";
import { calculateWeighbridgeMetrics } from "../src/server/services/weighbridge-calculator";
import { calculateWorkLogMetrics } from "../src/server/services/worklog-calculator";

test("weighbridge calculator computes netto, BJR, wait time, and passes normal ticket", () => {
  const result = calculateWeighbridgeMetrics({
    brutoKg: 11_000,
    taraKg: 3_500,
    refaksiPct: 2,
    bunchCount: 450,
    tphEstimateKg: 7_400,
    standardTareKg: 3_450,
    varianceAlertPct: 5,
    tareDeviationAlertKg: 250,
    arrivedMillAt: new Date("2026-12-20T09:00:00Z"),
    unloadedAt: new Date("2026-12-20T10:15:00Z"),
  });

  assert.equal(result.grossLoadKg, 7500);
  assert.equal(result.deductionKg, 150);
  assert.equal(result.nettoKg, 7350);
  assert.equal(result.nettoTon, 7.35);
  assert.equal(result.bjrKg, 16.33);
  assert.equal(result.varianceKg, -50);
  assert.equal(result.variancePct, -0.68);
  assert.equal(result.millWaitMinutes, 75);
  assert.equal(result.needsVerification, false);
  assert.equal(result.recommendedStatus, "TERVERIFIKASI");
});

test("weighbridge calculator flags PERLU_VERIFIKASI on high TPH variance or tare deviation", () => {
  const result = calculateWeighbridgeMetrics({
    brutoKg: 10_800,
    taraKg: 3_900,
    refaksiPct: 3,
    bunchCount: 420,
    tphEstimateKg: 7_800,
    standardTareKg: 3_450,
    varianceAlertPct: 5,
    tareDeviationAlertKg: 250,
  });

  assert.equal(result.needsVerification, true);
  assert.equal(result.recommendedStatus, "PERLU_VERIFIKASI");
  assert.equal(result.alertReasons.length, 2);
});

test("worklog calculator computes effective hours, excess basis, productivity, and wage for HADIR", () => {
  const result = calculateWorkLogMetrics({
    attendance: "HADIR",
    startTime: "07:00",
    endTime: "15:00",
    breakMinutes: 60,
    harvestedKg: 1450,
    looseFruitKg: 30,
    tariff: {
      dailyBasisKg: 1000,
      baseDailyWageIdr: 145_000,
      excessBonusPerKgIdr: 160,
      looseFruitBonusPerKgIdr: 350,
    },
  });

  assert.equal(result.effectiveHours, 7);
  assert.equal(result.excessBasisKg, 450);
  assert.equal(result.productivityKgPerHour, 207.14);
  assert.equal(result.estimatedWageIdr, 145_000 + 450 * 160 + 30 * 350);
});

test("worklog calculator zeroes all metrics and wage for IZIN, SAKIT, and ALPA", () => {
  for (const status of ["IZIN", "SAKIT", "ALPA"] as const) {
    const result = calculateWorkLogMetrics({
      attendance: status,
      startTime: "07:00",
      endTime: "15:00",
      breakMinutes: 60,
      harvestedKg: 1200,
      looseFruitKg: 20,
      tariff: {
        dailyBasisKg: 1000,
        baseDailyWageIdr: 145_000,
        excessBonusPerKgIdr: 160,
        looseFruitBonusPerKgIdr: 350,
      },
    });

    assert.equal(result.effectiveHours, 0);
    assert.equal(result.harvestedKg, 0);
    assert.equal(result.excessBasisKg, 0);
    assert.equal(result.estimatedWageIdr, 0);
  }
});
