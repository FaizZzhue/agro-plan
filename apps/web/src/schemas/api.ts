import { z } from "zod";

export const ApiErrorBodySchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.unknown().nullable().optional(),
});

export const ApiErrorEnvelopeSchema = z.object({
  success: z.literal(false),
  error: ApiErrorBodySchema,
});

export const MlHealthDataSchema = z.object({
  status: z.string(),
  service: z.string(),
  version: z.string(),
  uptimeSeconds: z.number(),
  activeModelLoaded: z.boolean(),
  loadedModelVersion: z.string().nullable(),
});

export const AnomalyDetectRequestSchema = z.object({
  contamination: z.number().min(0.01).max(0.5).default(0.08),
  records: z
    .array(
      z.object({
        recordId: z.string().min(1),
        blockCode: z.string().min(1),
        year: z.number().int(),
        month: z.number().int().min(1).max(12),
        harvestAreaHa: z.number().positive(),
        tbsTon: z.number().nonnegative(),
        bunchCount: z.number().int().nullable().optional(),
        avgBunchWeightKg: z.number().nullable().optional(),
        rainfallMm: z.number().nullable().optional(),
        rainDays: z.number().int().nullable().optional(),
        fertilizerKg: z.number().nullable().optional(),
        extraFeatures: z.record(z.unknown()).optional(),
      }),
    )
    .min(10),
});

export const AnomalyDetectDataSchema = z.object({
  totalEvaluated: z.number().int(),
  totalAnomalies: z.number().int(),
  isStub: z.boolean().optional(),
  anomalies: z.array(
    z.object({
      recordId: z.string(),
      anomalyScore: z.number(),
      severity: z.enum(["LOW", "MEDIUM", "HIGH"]),
      reasonSummary: z.string(),
    }),
  ),
});

export const ModelTrainDataSchema = z.object({
  isStub: z.boolean().optional(),
  split: z.object({
    trainStartPeriod: z.string(),
    trainEndPeriod: z.string(),
    testStartPeriod: z.string(),
    testEndPeriod: z.string(),
    trainRows: z.number().int(),
    testRows: z.number().int(),
  }),
  featureColumns: z.array(z.string()),
  recommendedAlgorithm: z.enum(["RANDOM_FOREST", "XGBOOST"]),
  models: z.array(
    z.object({
      versionTag: z.string(),
      algorithm: z.enum(["RANDOM_FOREST", "XGBOOST"]),
      artifactPath: z.string(),
      metrics: z.object({
        mae: z.number(),
        rmse: z.number(),
        mape: z.number(),
        r2: z.number(),
      }),
    }),
  ),
});

export const PredictExplainDataSchema = z.object({
  isStub: z.boolean().optional(),
  modelVersionTag: z.string(),
  predictedTbsTon: z.number(),
  lowerBoundTon: z.number().nullable(),
  upperBoundTon: z.number().nullable(),
  baseValueTon: z.number(),
  narrativeSummary: z.string(),
  shapContributions: z.array(
    z.object({
      featureName: z.string(),
      featureLabel: z.string(),
      featureValue: z.string(),
      shapValue: z.number(),
      impactDirection: z.enum(["POSITIVE", "NEGATIVE", "NEUTRAL"]),
      rank: z.number().int(),
      plainExplanation: z.string(),
    }),
  ),
});

export type ApiErrorEnvelope = z.infer<typeof ApiErrorEnvelopeSchema>;
export type MlHealthData = z.infer<typeof MlHealthDataSchema>;
export type AnomalyDetectData = z.infer<typeof AnomalyDetectDataSchema>;
export type ModelTrainData = z.infer<typeof ModelTrainDataSchema>;
export type PredictExplainData = z.infer<typeof PredictExplainDataSchema>;
