import { z } from "zod";
import { getMlConfig } from "@/lib/env";
import {
  AnomalyDetectDataSchema,
  ApiErrorEnvelopeSchema,
  MlHealthDataSchema,
  ModelTrainDataSchema,
  PredictExplainDataSchema,
  type AnomalyDetectData,
  type MlHealthData,
  type ModelTrainData,
  type PredictExplainData,
} from "@/schemas/api";

export type MlClientResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      status: number;
      code: string;
      message: string;
      retryable: boolean;
    };

type RequestOptions<T> = {
  path: string;
  method: "GET" | "POST";
  body?: unknown;
  timeoutMs: number;
  maxRetries: number;
  requireKey: boolean;
  schema: z.ZodType<T>;
};

const RETRYABLE_STATUSES = new Set([502, 503, 504]);
const RETRY_DELAY_MS = 2000;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function parseErrorResponse(response: Response): Promise<{
  code: string;
  message: string;
}> {
  try {
    const raw: unknown = await response.json();
    const parsed = ApiErrorEnvelopeSchema.safeParse(raw);
    if (parsed.success) {
      return {
        code: parsed.data.error.code,
        message: parsed.data.error.message,
      };
    }
  } catch {
    // Non-JSON error bodies fall through to generic status message
  }
  return {
    code:
      response.status === 401
        ? "INVALID_INTERNAL_KEY"
        : "ML_SERVICE_UNAVAILABLE",
    message: `ML service responded with HTTP ${response.status}.`,
  };
}

async function performSingleAttempt<T>(
  url: string,
  options: RequestOptions<T>,
  internalKey: string,
): Promise<MlClientResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs);
  const headers: Record<string, string> = { Accept: "application/json" };
  if (options.method === "POST") headers["Content-Type"] = "application/json";
  if (options.requireKey) headers["X-Internal-Key"] = internalKey;

  try {
    const response = await fetch(url, {
      method: options.method,
      headers,
      body: options.method === "POST" ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      const err = await parseErrorResponse(response);
      return {
        ok: false,
        status: response.status,
        retryable: RETRYABLE_STATUSES.has(response.status),
        ...err,
      };
    }

    const outerSchema = z.object({
      success: z.literal(true),
      data: z.unknown(),
    });
    const outer = outerSchema.safeParse(await response.json());
    if (!outer.success) {
      return {
        ok: false,
        status: 502,
        code: "INVALID_ML_RESPONSE",
        message: "ML service returned an unexpected response envelope.",
        retryable: false,
      };
    }

    const parsed = options.schema.safeParse(outer.data.data);
    if (!parsed.success) {
      return {
        ok: false,
        status: 502,
        code: "INVALID_ML_RESPONSE",
        message: "ML service returned an unexpected payload shape.",
        retryable: false,
      };
    }
    return { ok: true, data: parsed.data };
  } catch {
    return {
      ok: false,
      status: 503,
      code: "ML_SERVICE_UNAVAILABLE",
      message: "ML service is unreachable or currently waking up from cold start.",
      retryable: true,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function executeMlRequest<T>(
  options: RequestOptions<T>,
): Promise<MlClientResult<T>> {
  const { baseUrl, internalKey } = getMlConfig();
  if (options.requireKey && !internalKey) {
    return {
      ok: false,
      status: 503,
      code: "ML_CONFIG_MISSING",
      message: "ML_API_INTERNAL_KEY is not configured on the web server.",
      retryable: false,
    };
  }

  const url = `${baseUrl}${options.path}`;
  let lastError: MlClientResult<T> = {
    ok: false,
    status: 503,
    code: "ML_SERVICE_UNAVAILABLE",
    message: "ML service request exhausted retries.",
    retryable: true,
  };

  for (let attempt = 0; attempt <= options.maxRetries; attempt++) {
    const result = await performSingleAttempt(url, options, internalKey);
    if (result.ok || !result.retryable || attempt === options.maxRetries) {
      return result;
    }
    lastError = result;
    await delay(RETRY_DELAY_MS);
  }

  return lastError;
}

export const mlClient = {
  checkHealth(): Promise<MlClientResult<MlHealthData>> {
    return executeMlRequest({
      path: "/health",
      method: "GET",
      timeoutMs: 5000,
      maxRetries: 0,
      requireKey: false,
      schema: MlHealthDataSchema,
    });
  },

  detectAnomalies(payload: unknown): Promise<MlClientResult<AnomalyDetectData>> {
    return executeMlRequest({
      path: "/anomalies/detect",
      method: "POST",
      body: payload,
      timeoutMs: 25_000,
      maxRetries: 1,
      requireKey: true,
      schema: AnomalyDetectDataSchema,
    });
  },

  trainModels(payload: unknown): Promise<MlClientResult<ModelTrainData>> {
    return executeMlRequest({
      path: "/models/train",
      method: "POST",
      body: payload,
      timeoutMs: 90_000,
      maxRetries: 0,
      requireKey: true,
      schema: ModelTrainDataSchema,
    });
  },

  predictExplain(payload: unknown): Promise<MlClientResult<PredictExplainData>> {
    return executeMlRequest({
      path: "/predict-explain",
      method: "POST",
      body: payload,
      timeoutMs: 25_000,
      maxRetries: 1,
      requireKey: true,
      schema: PredictExplainDataSchema,
    });
  },
};
