import { z } from "zod";

const OptionalNumber = z.preprocess(
  (val) => (val === "" || val === null || val === undefined ? null : val),
  z.coerce.number().nullable(),
);

const OptionalInt = z.preprocess(
  (val) => (val === "" || val === null || val === undefined ? null : val),
  z.coerce.number().int().nullable(),
);

export const CreateProductionSchema = z.object({
  blockCode: z.string().trim().min(1, "Kode blok wajib diisi"),
  year: z.coerce.number().int().min(1990).max(2100),
  month: z.coerce.number().int().min(1).max(12),
  harvestAreaHa: z.coerce.number().positive("Luas panen harus > 0 ha"),
  tbsTon: z.coerce.number().nonnegative("Tonase TBS tidak boleh negatif"),
  bunchCount: OptionalInt.optional(),
  avgBunchWeightKg: OptionalNumber.optional(),
  rainfallMm: OptionalNumber.optional(),
  rainDays: OptionalInt.optional(),
  fertilizerKg: OptionalNumber.optional(),
  extraFeatures: z.record(z.unknown()).optional(),
});

export type CreateProductionInput = z.infer<typeof CreateProductionSchema>;
