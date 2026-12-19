-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'PENGELOLA', 'SUPERVISOR', 'PETUGAS_PENCATAT');

-- CreateEnum
CREATE TYPE "DataSourceType" AS ENUM ('MANUAL', 'CSV');

-- CreateEnum
CREATE TYPE "AnomalySeverity" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "AnomalyStatus" AS ENUM ('OPEN', 'CONFIRMED_VALID', 'REJECTED');

-- CreateEnum
CREATE TYPE "ModelAlgorithm" AS ENUM ('RANDOM_FOREST', 'XGBOOST');

-- CreateEnum
CREATE TYPE "ShapDirection" AS ENUM ('POSITIVE', 'NEGATIVE', 'NEUTRAL');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'PETUGAS_PENCATAT',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Block" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "afdeling" TEXT NOT NULL,
    "areaHa" DECIMAL(10,2) NOT NULL,
    "plantingYear" INTEGER NOT NULL,
    "palmCount" INTEGER,
    "soilType" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "Block_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionRecord" (
    "id" TEXT NOT NULL,
    "blockId" TEXT NOT NULL,
    "recordedById" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "harvestAreaHa" DECIMAL(10,2) NOT NULL,
    "tbsTon" DECIMAL(12,2) NOT NULL,
    "bunchCount" INTEGER,
    "avgBunchWeightKg" DECIMAL(8,2),
    "rainfallMm" DECIMAL(8,2),
    "rainDays" INTEGER,
    "fertilizerKg" DECIMAL(12,2),
    "extraFeatures" JSONB,
    "sourceType" "DataSourceType" NOT NULL DEFAULT 'MANUAL',
    "sourceFilePath" TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "ProductionRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnomalyFlag" (
    "id" TEXT NOT NULL,
    "productionRecordId" TEXT NOT NULL,
    "anomalyScore" DOUBLE PRECISION NOT NULL,
    "severity" "AnomalySeverity" NOT NULL,
    "status" "AnomalyStatus" NOT NULL DEFAULT 'OPEN',
    "reasonSummary" TEXT NOT NULL,
    "reviewedById" TEXT,
    "reviewedAt" TIMESTAMPTZ,
    "reviewNote" TEXT,
    "detectedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnomalyFlag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationalParam" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "effectiveFrom" TIMESTAMPTZ NOT NULL,
    "harvesterCapacityTonPerDay" DECIMAL(8,2) NOT NULL,
    "workingDaysPerMonth" INTEGER NOT NULL,
    "truckCapacityTon" DECIMAL(8,2) NOT NULL,
    "tripsPerTruckPerDay" INTEGER NOT NULL,
    "bufferPercent" DECIMAL(5,2) NOT NULL DEFAULT 10.00,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "updatedById" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "OperationalParam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModelVersion" (
    "id" TEXT NOT NULL,
    "versionTag" TEXT NOT NULL,
    "algorithm" "ModelAlgorithm" NOT NULL,
    "artifactPath" TEXT NOT NULL,
    "featureColumns" JSONB NOT NULL,
    "trainStartPeriod" TEXT NOT NULL,
    "trainEndPeriod" TEXT NOT NULL,
    "testStartPeriod" TEXT NOT NULL,
    "testEndPeriod" TEXT NOT NULL,
    "trainRows" INTEGER NOT NULL,
    "testRows" INTEGER NOT NULL,
    "mae" DOUBLE PRECISION NOT NULL,
    "rmse" DOUBLE PRECISION NOT NULL,
    "mape" DOUBLE PRECISION NOT NULL,
    "r2" DOUBLE PRECISION NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "trainedById" TEXT NOT NULL,
    "trainedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModelVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ForecastResult" (
    "id" TEXT NOT NULL,
    "blockId" TEXT NOT NULL,
    "modelVersionId" TEXT NOT NULL,
    "operationalParamId" TEXT NOT NULL,
    "requestedById" TEXT NOT NULL,
    "targetYear" INTEGER NOT NULL,
    "targetMonth" INTEGER NOT NULL,
    "predictedTbsTon" DECIMAL(12,2) NOT NULL,
    "lowerBoundTon" DECIMAL(12,2),
    "upperBoundTon" DECIMAL(12,2),
    "requiredHarvesters" INTEGER NOT NULL,
    "requiredTrucks" INTEGER NOT NULL,
    "requiredTripsPerDay" INTEGER NOT NULL,
    "narrativeSummary" TEXT NOT NULL,
    "isFallback" BOOLEAN NOT NULL DEFAULT false,
    "generatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ForecastResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ShapContribution" (
    "id" TEXT NOT NULL,
    "forecastResultId" TEXT NOT NULL,
    "featureName" TEXT NOT NULL,
    "featureLabel" TEXT NOT NULL,
    "featureValue" TEXT NOT NULL,
    "shapValue" DOUBLE PRECISION NOT NULL,
    "impactDirection" "ShapDirection" NOT NULL,
    "rank" INTEGER NOT NULL,
    "plainExplanation" TEXT NOT NULL,

    CONSTRAINT "ShapContribution_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Block_code_key" ON "Block"("code");

-- CreateIndex
CREATE INDEX "Block_afdeling_idx" ON "Block"("afdeling");

-- CreateIndex
CREATE INDEX "ProductionRecord_blockId_idx" ON "ProductionRecord"("blockId");

-- CreateIndex
CREATE INDEX "ProductionRecord_recordedById_idx" ON "ProductionRecord"("recordedById");

-- CreateIndex
CREATE INDEX "ProductionRecord_year_month_idx" ON "ProductionRecord"("year", "month");

-- CreateIndex
CREATE UNIQUE INDEX "ProductionRecord_blockId_year_month_key" ON "ProductionRecord"("blockId", "year", "month");

-- CreateIndex
CREATE UNIQUE INDEX "AnomalyFlag_productionRecordId_key" ON "AnomalyFlag"("productionRecordId");

-- CreateIndex
CREATE INDEX "AnomalyFlag_reviewedById_idx" ON "AnomalyFlag"("reviewedById");

-- CreateIndex
CREATE INDEX "AnomalyFlag_status_severity_idx" ON "AnomalyFlag"("status", "severity");

-- CreateIndex
CREATE INDEX "OperationalParam_updatedById_idx" ON "OperationalParam"("updatedById");

-- CreateIndex
CREATE INDEX "OperationalParam_isActive_idx" ON "OperationalParam"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "ModelVersion_versionTag_key" ON "ModelVersion"("versionTag");

-- CreateIndex
CREATE INDEX "ModelVersion_trainedById_idx" ON "ModelVersion"("trainedById");

-- CreateIndex
CREATE INDEX "ModelVersion_isActive_idx" ON "ModelVersion"("isActive");

-- CreateIndex
CREATE INDEX "ModelVersion_algorithm_trainedAt_idx" ON "ModelVersion"("algorithm", "trainedAt");

-- CreateIndex
CREATE INDEX "ForecastResult_blockId_idx" ON "ForecastResult"("blockId");

-- CreateIndex
CREATE INDEX "ForecastResult_modelVersionId_idx" ON "ForecastResult"("modelVersionId");

-- CreateIndex
CREATE INDEX "ForecastResult_operationalParamId_idx" ON "ForecastResult"("operationalParamId");

-- CreateIndex
CREATE INDEX "ForecastResult_requestedById_idx" ON "ForecastResult"("requestedById");

-- CreateIndex
CREATE INDEX "ForecastResult_blockId_targetYear_targetMonth_idx" ON "ForecastResult"("blockId", "targetYear", "targetMonth");

-- CreateIndex
CREATE INDEX "ShapContribution_forecastResultId_idx" ON "ShapContribution"("forecastResultId");

-- CreateIndex
CREATE UNIQUE INDEX "ShapContribution_forecastResultId_featureName_key" ON "ShapContribution"("forecastResultId", "featureName");

-- AddForeignKey
ALTER TABLE "ProductionRecord" ADD CONSTRAINT "ProductionRecord_blockId_fkey" FOREIGN KEY ("blockId") REFERENCES "Block"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionRecord" ADD CONSTRAINT "ProductionRecord_recordedById_fkey" FOREIGN KEY ("recordedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnomalyFlag" ADD CONSTRAINT "AnomalyFlag_productionRecordId_fkey" FOREIGN KEY ("productionRecordId") REFERENCES "ProductionRecord"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnomalyFlag" ADD CONSTRAINT "AnomalyFlag_reviewedById_fkey" FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationalParam" ADD CONSTRAINT "OperationalParam_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModelVersion" ADD CONSTRAINT "ModelVersion_trainedById_fkey" FOREIGN KEY ("trainedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForecastResult" ADD CONSTRAINT "ForecastResult_blockId_fkey" FOREIGN KEY ("blockId") REFERENCES "Block"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForecastResult" ADD CONSTRAINT "ForecastResult_modelVersionId_fkey" FOREIGN KEY ("modelVersionId") REFERENCES "ModelVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForecastResult" ADD CONSTRAINT "ForecastResult_operationalParamId_fkey" FOREIGN KEY ("operationalParamId") REFERENCES "OperationalParam"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForecastResult" ADD CONSTRAINT "ForecastResult_requestedById_fkey" FOREIGN KEY ("requestedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ShapContribution" ADD CONSTRAINT "ShapContribution_forecastResultId_fkey" FOREIGN KEY ("forecastResultId") REFERENCES "ForecastResult"("id") ON DELETE CASCADE ON UPDATE CASCADE;
