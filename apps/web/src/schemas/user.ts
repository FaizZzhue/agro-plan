import { z } from "zod";

export const RoleEnumSchema = z.enum([
  "ADMIN",
  "SUPERVISOR",
  "PETUGAS_PENCATAT",
]);

export const CreateUserSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.string().trim().email("Format email tidak valid").max(160),
  password: z.string().min(8, "Kata sandi minimal 8 karakter").max(100),
  role: RoleEnumSchema,
});

export const UpdateUserSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: RoleEnumSchema.optional(),
  isActive: z.boolean().optional(),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
