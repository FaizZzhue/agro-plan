import { z } from "zod";

export const CreateBlockSchema = z.object({
  code: z
    .string()
    .trim()
    .min(2, "Kode blok minimal 2 karakter")
    .max(32, "Kode blok maksimal 32 karakter")
    .regex(/^[A-Za-z0-9_-]+$/, "Kode blok hanya boleh huruf, angka, - atau _"),
  name: z.string().trim().min(2, "Nama blok minimal 2 karakter").max(120),
  afdeling: z.string().trim().min(1, "Afdeling wajib diisi").max(60),
  areaHa: z.coerce.number().positive("Luas panen harus lebih dari 0 ha").max(10000),
  plantingYear: z.coerce.number().int().min(1980).max(2035),
  palmCount: z.coerce.number().int().positive().max(2_000_000).nullable().optional(),
  soilType: z.string().trim().max(80).nullable().optional(),
});

export const UpdateBlockSchema = CreateBlockSchema.partial().extend({
  isActive: z.boolean().optional(),
});

export type CreateBlockInput = z.infer<typeof CreateBlockSchema>;
export type UpdateBlockInput = z.infer<typeof UpdateBlockSchema>;
