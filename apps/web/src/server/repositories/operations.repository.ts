import { prisma } from "@/lib/prisma";
import type { OperationalParamInput } from "@/schemas/operations";

export async function getActiveOperationalParam() {
  return prisma.operationalParam.findFirst({
    where: { isActive: true },
    include: { updatedBy: { select: { id: true, name: true } } },
    orderBy: { updatedAt: "desc" },
  });
}

export async function listOperationalParams() {
  return prisma.operationalParam.findMany({
    include: { updatedBy: { select: { id: true, name: true } } },
    orderBy: [{ isActive: "desc" }, { updatedAt: "desc" }],
    take: 20,
  });
}

export async function saveActiveOperationalParam(params: {
  updatedById: string;
  input: OperationalParamInput;
}) {
  return prisma.$transaction(async (tx) => {
    await tx.operationalParam.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });

    return tx.operationalParam.create({
      data: {
        name: params.input.name,
        effectiveFrom: new Date(),
        harvesterCapacityTonPerDay: params.input.harvesterCapacityTonPerDay,
        workingDaysPerMonth: params.input.workingDaysPerMonth,
        truckCapacityTon: params.input.truckCapacityTon,
        tripsPerTruckPerDay: params.input.tripsPerTruckPerDay,
        bufferPercent: params.input.bufferPercent,
        isActive: true,
        updatedById: params.updatedById,
      },
      include: { updatedBy: { select: { id: true, name: true } } },
    });
  });
}
