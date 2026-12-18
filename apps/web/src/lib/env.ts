import { z } from "zod";

const ServerEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DIRECT_URL: z.string().min(1).optional(),
  AUTH_SECRET: z.string().min(16, "AUTH_SECRET must be at least 16 characters"),
  AUTH_URL: z.string().url().optional(),
  ML_API_URL: z.string().url().default("http://localhost:8000"),
  ML_API_INTERNAL_KEY: z.string().min(1, "ML_API_INTERNAL_KEY is required"),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  SUPABASE_STORAGE_BUCKET: z.string().min(1).default("agroplan-artifacts"),
  NEXT_PUBLIC_SHOW_DEMO_CREDENTIALS: z
    .enum(["true", "false"])
    .optional()
    .default("false"),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

let cachedEnv: ServerEnv | null = null;

/**
 * Validated lazily on first server call so static Next.js build steps
 * do not fail when runtime-only secrets are injected at deploy time.
 */
export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsed = ServerEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const missing = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid server environment configuration: ${missing}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

export function getMlConfig(): { baseUrl: string; internalKey: string } {
  const baseUrl = process.env.ML_API_URL?.trim() || "http://localhost:8000";
  const internalKey = process.env.ML_API_INTERNAL_KEY?.trim() || "";
  return { baseUrl: baseUrl.replace(/\/+$/, ""), internalKey };
}
