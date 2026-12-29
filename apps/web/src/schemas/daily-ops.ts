import { z } from "zod";

export const CreateHarvesterSchema = z.object({
  employeeCode: z.string().trim().min(2).max(32),
  name: z.string().trim().min(2).max(120),
  afdeling: z.string().trim().min(1).max(60),
  phone: z.string().trim().max(32).nullable().optional(),
});

export const CreateTruckSchema = z.object({
  plateNumber: z.string().trim().min(3).max(24),
  driverName: z.string().trim().min(2).max(100),
  capacityTon: z.coerce.number().positive().max(40),
  standardTareKg: z.coerce.number().positive().max(25_000),
});

export const UpdateTariffSchema = z.object({
  name: z.string().trim().min(2).max(120),
  dailyBasisKg: z.coerce.number().positive().max(10_000),
  baseDailyWageIdr: z.coerce.number().nonnegative().max(10_000_000),
  excessBonusPerKgIdr: z.coerce.number().nonnegative().max(100_000),
  looseFruitBonusPerKgIdr: z.coerce.number().nonnegative().max(100_000),
  varianceAlertPct: z.coerce.number().positive().max(50),
  tareDeviationAlertKg: z.coerce.number().positive().max(5000),
});

export const CreateWeighTicketStage1Schema = z.object({
  ticketNumber: z.string().trim().min(3).max(40),
  spbNumber: z.string().trim().max(40).optional(),
  blockId: z.string().min(1),
  truckId: z.string().min(1),
  ticketDate: z.string().optional(),
  brutoKg: z.coerce.number().positive().max(80_000),
  bunchCount: z.coerce.number().int().nonnegative().max(10_000),
  tphEstimateKg: z.coerce.number().positive().max(60_000).nullable().optional(),
  restanKg: z.coerce.number().nonnegative().max(60_000).default(0),
});

export const CompleteWeighTicketStage2Schema = z.object({
  action: z.literal("COMPLETE_TARA"),
  taraKg: z.coerce.number().positive().max(30_000),
  refaksiPct: z.coerce.number().min(0).max(50).default(0),
  restanKg: z.coerce.number().nonnegative().max(60_000).optional(),
  arrivedMillAt: z.string().optional(),
  unloadedAt: z.string().optional(),
});

export const VerifyWeighTicketSchema = z.object({
  action: z.literal("VERIFY"),
  status: z.enum(["TERVERIFIKASI", "DITOLAK"]),
  verificationNote: z.string().trim().max(400).optional(),
});

export const PatchWeighTicketSchema = z.discriminatedUnion("action", [
  CompleteWeighTicketStage2Schema,
  VerifyWeighTicketSchema,
]);

export const WorkLogRowInputSchema = z.object({
  harvesterId: z.string().min(1),
  attendance: z.enum(["HADIR", "IZIN", "SAKIT", "ALPA"]).default("HADIR"),
  startTime: z.string().max(10).nullable().optional(),
  endTime: z.string().max(10).nullable().optional(),
  breakMinutes: z.coerce.number().int().min(0).max(240).default(60),
  bunchCount: z.coerce.number().int().nonnegative().default(0),
  harvestedKg: z.coerce.number().nonnegative().default(0),
  looseFruitKg: z.coerce.number().nonnegative().default(0),
  notes: z.string().trim().max(300).optional(),
});

export const BatchWorkLogSchema = z.object({
  workDate: z.string().min(8),
  blockId: z.string().min(1),
  entries: z.array(WorkLogRowInputSchema).min(1).max(50),
});

export const CommitReconciliationSchema = z.object({
  year: z.coerce.number().int().min(2020).max(2040),
  month: z.coerce.number().int().min(1).max(12),
  blockIds: z.array(z.string().min(1)).optional(),
});
