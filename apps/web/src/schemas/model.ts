import { z } from "zod";

export const TrainModelSchema = z.object({
  trainRatio: z.coerce.number().min(0.6).max(0.9).default(0.8),
});

export type TrainModelInput = z.infer<typeof TrainModelSchema>;
