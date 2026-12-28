import type { z } from "zod";
import { prisma } from "@/lib/prisma";
import { serializeRecord } from "@/lib/serialize";
import type { BatchWorkLogSchema } from "@/schemas/daily-ops";
import { getActiveTariffValues } from "@/server/services/master-ops.service";
import { calculateWorkLogMetrics } from "@/server/services/worklog-calculator";

export async function listHarvestWorkLogs(limit = 100) {
  const logs = await prisma.harvestWorkLog.findMany({
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true } },
      harvester: { select: { id: true, employeeCode: true, name: true, afdeling: true } },
      recordedBy: { select: { name: true } },
      verifiedBy: { select: { name: true } },
    },
    orderBy: [{ workDate: "desc" }, { createdAt: "desc" }],
    take: limit,
  });
  return serializeRecord(logs);
}

export async function saveBatchWorkLogs(
  input: z.infer<typeof BatchWorkLogSchema>,
  recordedById: string,
) {
  const tariff = await getActiveTariffValues();
  const normalizedDate = new Date(`${input.workDate.slice(0, 10)}T00:00:00.000Z`);

  const saved = await prisma.$transaction(
    input.entries.map((entry) => {
      const calc = calculateWorkLogMetrics({
        attendance: entry.attendance,
        startTime: entry.startTime,
        endTime: entry.endTime,
        breakMinutes: entry.breakMinutes,
        harvestedKg: entry.harvestedKg,
        looseFruitKg: entry.looseFruitKg,
        tariff,
      });

      return prisma.harvestWorkLog.upsert({
        where: {
          workDate_blockId_harvesterId: {
            workDate: normalizedDate,
            blockId: input.blockId,
            harvesterId: entry.harvesterId,
          },
        },
        update: {
          attendance: entry.attendance,
          startTime: entry.attendance === "HADIR" ? (entry.startTime ?? "07:00") : null,
          endTime: entry.attendance === "HADIR" ? (entry.endTime ?? "15:00") : null,
          breakMinutes: entry.attendance === "HADIR" ? entry.breakMinutes : 0,
          effectiveHours: calc.effectiveHours,
          bunchCount: entry.attendance === "HADIR" ? entry.bunchCount : 0,
          harvestedKg: calc.harvestedKg,
          looseFruitKg: calc.looseFruitKg,
          basisKg: calc.basisKg,
          excessBasisKg: calc.excessBasisKg,
          estimatedWageIdr: calc.estimatedWageIdr,
          notes: entry.notes ?? null,
        },
        create: {
          workDate: normalizedDate,
          blockId: input.blockId,
          harvesterId: entry.harvesterId,
          recordedById,
          attendance: entry.attendance,
          startTime: entry.attendance === "HADIR" ? (entry.startTime ?? "07:00") : null,
          endTime: entry.attendance === "HADIR" ? (entry.endTime ?? "15:00") : null,
          breakMinutes: entry.attendance === "HADIR" ? entry.breakMinutes : 0,
          effectiveHours: calc.effectiveHours,
          bunchCount: entry.attendance === "HADIR" ? entry.bunchCount : 0,
          harvestedKg: calc.harvestedKg,
          looseFruitKg: calc.looseFruitKg,
          basisKg: calc.basisKg,
          excessBasisKg: calc.excessBasisKg,
          estimatedWageIdr: calc.estimatedWageIdr,
          isVerified: false,
          notes: entry.notes ?? null,
        },
      });
    }),
  );

  return serializeRecord(saved);
}

export async function verifyWorkLog(logId: string, verifiedById: string) {
  const existing = await prisma.harvestWorkLog.findUnique({ where: { id: logId } });
  if (!existing) return null;

  const updated = await prisma.harvestWorkLog.update({
    where: { id: logId },
    data: { isVerified: true, verifiedById },
  });
  return serializeRecord(updated);
}
