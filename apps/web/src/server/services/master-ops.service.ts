import { prisma } from "@/lib/prisma";
import { decimalToNumber, serializeRecord } from "@/lib/serialize";
import type { z } from "zod";
import type {
  CreateHarvesterSchema,
  CreateTruckSchema,
  UpdateTariffSchema,
} from "@/schemas/daily-ops";

export const DEFAULT_TARIFF = {
  dailyBasisKg: 1000,
  baseDailyWageIdr: 145_000,
  excessBonusPerKgIdr: 160,
  looseFruitBonusPerKgIdr: 350,
  varianceAlertPct: 5,
  tareDeviationAlertKg: 250,
};

export async function getActiveTariffValues() {
  const active = await prisma.operationalTariff.findFirst({
    where: { isActive: true },
    orderBy: { updatedAt: "desc" },
  });
  if (!active) return DEFAULT_TARIFF;
  return {
    dailyBasisKg: decimalToNumber(active.dailyBasisKg),
    baseDailyWageIdr: decimalToNumber(active.baseDailyWageIdr),
    excessBonusPerKgIdr: decimalToNumber(active.excessBonusPerKgIdr),
    looseFruitBonusPerKgIdr: decimalToNumber(active.looseFruitBonusPerKgIdr),
    varianceAlertPct: decimalToNumber(active.varianceAlertPct),
    tareDeviationAlertKg: decimalToNumber(active.tareDeviationAlertKg),
  };
}

export async function getMasterOpsData() {
  const [harvesters, trucks, activeTariff, tariffHistory] = await Promise.all([
    prisma.harvester.findMany({ orderBy: [{ afdeling: "asc" }, { employeeCode: "asc" }] }),
    prisma.truck.findMany({ orderBy: { plateNumber: "asc" } }),
    prisma.operationalTariff.findFirst({
      where: { isActive: true },
      include: { updatedBy: { select: { name: true } } },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.operationalTariff.findMany({
      include: { updatedBy: { select: { name: true } } },
      orderBy: { updatedAt: "desc" },
      take: 10,
    }),
  ]);

  return {
    harvesters: serializeRecord(harvesters),
    trucks: serializeRecord(trucks),
    activeTariff: activeTariff ? serializeRecord(activeTariff) : null,
    tariffHistory: serializeRecord(tariffHistory),
  };
}

export async function createHarvester(
  input: z.infer<typeof CreateHarvesterSchema>,
) {
  const code = input.employeeCode.toUpperCase();
  const exists = await prisma.harvester.findUnique({ where: { employeeCode: code } });
  if (exists) {
    return { ok: false as const, status: 409, message: `Kode pemanen '${code}' sudah terdaftar.` };
  }
  const created = await prisma.harvester.create({
    data: {
      employeeCode: code,
      name: input.name,
      afdeling: input.afdeling,
      phone: input.phone ?? null,
    },
  });
  return { ok: true as const, data: serializeRecord(created) };
}

export async function createTruck(input: z.infer<typeof CreateTruckSchema>) {
  const plate = input.plateNumber.toUpperCase();
  const exists = await prisma.truck.findUnique({ where: { plateNumber: plate } });
  if (exists) {
    return { ok: false as const, status: 409, message: `Nomor polisi '${plate}' sudah terdaftar.` };
  }
  const created = await prisma.truck.create({
    data: {
      plateNumber: plate,
      driverName: input.driverName,
      capacityTon: input.capacityTon,
      standardTareKg: input.standardTareKg,
    },
  });
  return { ok: true as const, data: serializeRecord(created) };
}

export async function saveOperationalTariff(
  input: z.infer<typeof UpdateTariffSchema>,
  updatedById: string,
) {
  const saved = await prisma.$transaction(async (tx) => {
    await tx.operationalTariff.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
    return tx.operationalTariff.create({
      data: {
        ...input,
        isActive: true,
        updatedById,
      },
    });
  });
  return serializeRecord(saved);
}

export async function toggleMasterEntity(
  entity: "harvester" | "truck",
  id: string,
  isActive: boolean,
) {
  if (entity === "harvester") {
    const updated = await prisma.harvester.update({
      where: { id },
      data: { isActive },
    });
    return serializeRecord(updated);
  }
  const updated = await prisma.truck.update({
    where: { id },
    data: { isActive },
  });
  return serializeRecord(updated);
}
