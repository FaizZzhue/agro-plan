import type { Role } from "@prisma/client";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
};

export const ROLE_OPTIONS: readonly Role[] = ["ADMIN", "SUPERVISOR", "PETUGAS_PENCATAT"];
