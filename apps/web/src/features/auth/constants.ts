import type { LoginActionState } from "@/features/auth/actions";

export const DEMO_ACCOUNT_EMAILS = [
  { role: "ADMIN & PENGELOLA", email: "admin@agroplan.local" },
  { role: "SUPERVISOR", email: "supervisor@agroplan.local" },
  { role: "PETUGAS_PENCATAT", email: "petugas@agroplan.local" },
] as const;

export const INITIAL_LOGIN_STATE: LoginActionState = { error: null };
