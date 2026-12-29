export type WeighbridgeCalcInput = {
  brutoKg: number;
  taraKg: number;
  refaksiPct: number;
  bunchCount: number;
  tphEstimateKg?: number | null;
  standardTareKg: number;
  varianceAlertPct: number;
  tareDeviationAlertKg: number;
  arrivedMillAt?: Date | null;
  unloadedAt?: Date | null;
};

export type WeighbridgeCalcResult = {
  grossLoadKg: number;
  deductionKg: number;
  nettoKg: number;
  nettoTon: number;
  bjrKg: number | null;
  varianceKg: number | null;
  variancePct: number | null;
  tareDeviationKg: number;
  millWaitMinutes: number | null;
  needsVerification: boolean;
  recommendedStatus: "PERLU_VERIFIKASI" | "TERVERIFIKASI";
  alertReasons: string[];
};

function round2(value: number): number {
  return Number(value.toFixed(2));
}

export function calculateWeighbridgeMetrics(
  input: WeighbridgeCalcInput,
): WeighbridgeCalcResult {
  const grossLoadKg = round2(Math.max(0, input.brutoKg - input.taraKg));
  const clampedRefaksi = Math.min(Math.max(input.refaksiPct, 0), 100);
  const deductionKg = round2(grossLoadKg * (clampedRefaksi / 100));
  const nettoKg = round2(Math.max(0, grossLoadKg - deductionKg));
  const nettoTon = Number((nettoKg / 1000).toFixed(3));
  const bjrKg =
    input.bunchCount > 0 ? round2(nettoKg / input.bunchCount) : null;

  const hasTph =
    typeof input.tphEstimateKg === "number" && input.tphEstimateKg > 0;
  const varianceKg = hasTph
    ? round2(nettoKg - (input.tphEstimateKg as number))
    : null;
  const variancePct = hasTph
    ? round2(
        ((nettoKg - (input.tphEstimateKg as number)) /
          (input.tphEstimateKg as number)) *
          100,
      )
    : null;

  const tareDeviationKg = round2(input.taraKg - input.standardTareKg);

  let millWaitMinutes: number | null = null;
  if (input.arrivedMillAt && input.unloadedAt) {
    const diffMs = input.unloadedAt.getTime() - input.arrivedMillAt.getTime();
    millWaitMinutes = diffMs >= 0 ? Math.round(diffMs / 60_000) : 0;
  }

  const alertReasons: string[] = [];
  if (
    variancePct !== null &&
    Math.abs(variancePct) > Math.abs(input.varianceAlertPct)
  ) {
    alertReasons.push(
      `Selisih taksasi TPH ${variancePct >= 0 ? "+" : ""}${variancePct.toFixed(2)}% melebihi ambang ±${input.varianceAlertPct}%.`,
    );
  }
  if (Math.abs(tareDeviationKg) > Math.abs(input.tareDeviationAlertKg)) {
    alertReasons.push(
      `Deviasi tara truk ${tareDeviationKg >= 0 ? "+" : ""}${tareDeviationKg.toFixed(0)} kg melebihi batas ±${input.tareDeviationAlertKg} kg.`,
    );
  }

  const needsVerification = alertReasons.length > 0;
  return {
    grossLoadKg,
    deductionKg,
    nettoKg,
    nettoTon,
    bjrKg,
    varianceKg,
    variancePct,
    tareDeviationKg,
    millWaitMinutes,
    needsVerification,
    recommendedStatus: needsVerification ? "PERLU_VERIFIKASI" : "TERVERIFIKASI",
    alertReasons,
  };
}
