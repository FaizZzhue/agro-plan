import { z } from "zod";

export const OperationalParamSchema = z.object({
  name: z.string().trim().min(2, "Nama profil parameter wajib diisi").max(120),
  harvesterCapacityTonPerDay: z.coerce.number().positive().max(20),
  workingDaysPerMonth: z.coerce.number().int().min(1).max(31),
  truckCapacityTon: z.coerce.number().positive().max(50),
  tripsPerTruckPerDay: z.coerce.number().int().min(1).max(20),
  bufferPercent: z.coerce.number().min(0).max(50),
});

export type OperationalParamInput = z.infer<typeof OperationalParamSchema>;
