import type { WeighTicketStatus } from "@prisma/client";
import type { z } from "zod";
import { prisma } from "@/lib/prisma";
import { decimalToNullableNumber, decimalToNumber, serializeRecord } from "@/lib/serialize";
import type {
  CompleteWeighTicketStage2Schema,
  CreateWeighTicketStage1Schema,
  VerifyWeighTicketSchema,
} from "@/schemas/daily-ops";
import { getActiveTariffValues } from "@/server/services/master-ops.service";
import { calculateWeighbridgeMetrics } from "@/server/services/weighbridge-calculator";

export async function listWeighTickets(status?: WeighTicketStatus) {
  const tickets = await prisma.weighTicket.findMany({
    where: status ? { status } : undefined,
    include: {
      block: { select: { id: true, code: true, name: true, afdeling: true } },
      truck: { select: { id: true, plateNumber: true, driverName: true, standardTareKg: true } },
      recordedBy: { select: { id: true, name: true } },
      verifiedBy: { select: { id: true, name: true } },
    },
    orderBy: [{ ticketDate: "desc" }, { createdAt: "desc" }],
    take: 100,
  });
  return serializeRecord(tickets);
}

export async function createWeighTicketStage1(
  input: z.infer<typeof CreateWeighTicketStage1Schema>,
  recordedById: string,
) {
  const ticketNumber = input.ticketNumber.toUpperCase();
  const existing = await prisma.weighTicket.findUnique({ where: { ticketNumber } });
  if (existing) {
    return {
      ok: false as const,
      status: 409,
      message: `Nomor tiket '${ticketNumber}' sudah digunakan.`,
    };
  }

  const created = await prisma.weighTicket.create({
    data: {
      ticketNumber,
      spbNumber: input.spbNumber || null,
      blockId: input.blockId,
      truckId: input.truckId,
      recordedById,
      ticketDate: input.ticketDate ? new Date(input.ticketDate) : new Date(),
      brutoKg: input.brutoKg,
      bunchCount: input.bunchCount,
      tphEstimateKg: input.tphEstimateKg ?? null,
      restanKg: input.restanKg,
      departedAt: new Date(),
      status: "MENUNGGU_TARA",
    },
    include: {
      block: { select: { code: true, name: true } },
      truck: { select: { plateNumber: true, driverName: true } },
    },
  });

  return { ok: true as const, data: serializeRecord(created) };
}

export async function completeWeighTicketStage2(
  ticketId: string,
  input: z.infer<typeof CompleteWeighTicketStage2Schema>,
) {
  const ticket = await prisma.weighTicket.findUnique({
    where: { id: ticketId },
    include: { truck: true },
  });
  if (!ticket) {
    return { ok: false as const, status: 404, message: "Tiket timbangan tidak ditemukan." };
  }

  const brutoKg = decimalToNumber(ticket.brutoKg);
  if (input.taraKg >= brutoKg) {
    return {
      ok: false as const,
      status: 400,
      message: "Berat tara tidak boleh lebih besar atau sama dengan berat bruto.",
    };
  }

  const tariff = await getActiveTariffValues();
  const arrivedMillAt = input.arrivedMillAt
    ? new Date(input.arrivedMillAt)
    : ticket.arrivedMillAt ?? ticket.departedAt ?? new Date();
  const unloadedAt = input.unloadedAt ? new Date(input.unloadedAt) : new Date();

  const calc = calculateWeighbridgeMetrics({
    brutoKg,
    taraKg: input.taraKg,
    refaksiPct: input.refaksiPct,
    bunchCount: ticket.bunchCount,
    tphEstimateKg: decimalToNullableNumber(ticket.tphEstimateKg),
    standardTareKg: decimalToNumber(ticket.truck.standardTareKg),
    varianceAlertPct: tariff.varianceAlertPct,
    tareDeviationAlertKg: tariff.tareDeviationAlertKg,
    arrivedMillAt,
    unloadedAt,
  });

  const updated = await prisma.weighTicket.update({
    where: { id: ticketId },
    data: {
      taraKg: input.taraKg,
      refaksiPct: input.refaksiPct,
      deductionKg: calc.deductionKg,
      nettoKg: calc.nettoKg,
      bjrKg: calc.bjrKg,
      varianceKg: calc.varianceKg,
      variancePct: calc.variancePct,
      ...(input.restanKg !== undefined ? { restanKg: input.restanKg } : {}),
      arrivedMillAt,
      unloadedAt,
      millWaitMinutes: calc.millWaitMinutes,
      status: calc.recommendedStatus,
      verificationNote:
        calc.alertReasons.length > 0 ? calc.alertReasons.join(" ") : null,
    },
  });

  return {
    ok: true as const,
    data: {
      ticket: serializeRecord(updated),
      alertReasons: calc.alertReasons,
    },
  };
}

export async function verifyWeighTicket(
  ticketId: string,
  input: z.infer<typeof VerifyWeighTicketSchema>,
  verifiedById: string,
) {
  const existing = await prisma.weighTicket.findUnique({ where: { id: ticketId } });
  if (!existing) {
    return { ok: false as const, status: 404, message: "Tiket timbangan tidak ditemukan." };
  }

  const updated = await prisma.weighTicket.update({
    where: { id: ticketId },
    data: {
      status: input.status,
      verifiedById,
      verifiedAt: new Date(),
      verificationNote: input.verificationNote ?? existing.verificationNote,
    },
  });
  return { ok: true as const, data: serializeRecord(updated) };
}
