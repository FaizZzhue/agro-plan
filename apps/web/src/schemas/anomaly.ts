import { z } from "zod";

export const ReviewAnomalySchema = z.object({
  status: z.enum(["CONFIRMED_VALID", "REJECTED"]),
  reviewNote: z.string().trim().max(500).optional(),
  correctedTbsTon: z.coerce
    .number()
    .nonnegative("Tonase koreksi tidak boleh negatif")
    .optional(),
});

export type ReviewAnomalyInput = z.infer<typeof ReviewAnomalySchema>;
