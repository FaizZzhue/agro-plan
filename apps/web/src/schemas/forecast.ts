import { z } from "zod";

export const GenerateForecastSchema = z.object({
  mode: z.enum(["single", "batch"]).default("single"),
  blockId: z.string().min(1).optional(),
  targetYear: z.coerce.number().int().min(2020).max(2040),
  targetMonth: z.coerce.number().int().min(1).max(12),
});

export type GenerateForecastInput = z.infer<typeof GenerateForecastSchema>;
