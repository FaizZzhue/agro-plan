import { prisma } from "@/lib/prisma";
import { decimalToNumber } from "@/lib/serialize";

export type AuditLogEntry = {
  id: string;
  category: "PRODUCTION" | "ANOMALY" | "MODEL" | "FORECAST" | "OPERATIONS";
  action: string;
  actorName: string;
  actorRole: string;
  detail: string;
  timestamp: string;
};

export async function getSystemAuditFeed(limit = 50): Promise<AuditLogEntry[]> {
  const [productions, anomalies, models, forecasts, params] = await Promise.all([
    prisma.productionRecord.findMany({
      include: {
        block: { select: { code: true } },
        recordedBy: { select: { name: true, role: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
    prisma.anomalyFlag.findMany({
      where: { reviewedById: { not: null } },
      include: {
        productionRecord: {
          include: { block: { select: { code: true } } },
        },
        reviewedBy: { select: { name: true, role: true } },
      },
      orderBy: { reviewedAt: "desc" },
      take: 15,
    }),
    prisma.modelVersion.findMany({
      include: { trainedBy: { select: { name: true, role: true } } },
      orderBy: { trainedAt: "desc" },
      take: 10,
    }),
    prisma.forecastResult.findMany({
      include: {
        block: { select: { code: true } },
        requestedBy: { select: { name: true, role: true } },
      },
      orderBy: { generatedAt: "desc" },
      take: 15,
    }),
    prisma.operationalParam.findMany({
      include: { updatedBy: { select: { name: true, role: true } } },
      orderBy: { updatedAt: "desc" },
      take: 10,
    }),
  ]);

  const entries: AuditLogEntry[] = [];

  for (const row of productions) {
    entries.push({
      id: `prod-${row.id}`,
      category: "PRODUCTION",
      action: row.sourceType === "CSV" ? "Impor CSV Produksi" : "Input Manual Produksi",
      actorName: row.recordedBy.name,
      actorRole: row.recordedBy.role,
      detail: `${row.block.code} (${row.year}-${String(row.month).padStart(2, "0")}): ${decimalToNumber(row.tbsTon).toFixed(1)} ton TBS`,
      timestamp: row.createdAt.toISOString(),
    });
  }

  for (const row of anomalies) {
    if (!row.reviewedBy || !row.reviewedAt) continue;
    entries.push({
      id: `anom-${row.id}`,
      category: "ANOMALY",
      action: `Review Anomali → ${row.status}`,
      actorName: row.reviewedBy.name,
      actorRole: row.reviewedBy.role,
      detail: `${row.productionRecord.block.code} (${row.productionRecord.year}-${String(row.productionRecord.month).padStart(2, "0")})${row.reviewNote ? ` · ${row.reviewNote}` : ""}`,
      timestamp: row.reviewedAt.toISOString(),
    });
  }

  for (const row of models) {
    entries.push({
      id: `model-${row.id}`,
      category: "MODEL",
      action: `Pelatihan ${row.algorithm}`,
      actorName: row.trainedBy.name,
      actorRole: row.trainedBy.role,
      detail: `${row.versionTag} · R² ${row.r2.toFixed(3)} · RMSE ${row.rmse.toFixed(2)} ton`,
      timestamp: row.trainedAt.toISOString(),
    });
  }

  for (const row of forecasts) {
    entries.push({
      id: `fc-${row.id}`,
      category: "FORECAST",
      action: "Prediksi TBS & SHAP",
      actorName: row.requestedBy.name,
      actorRole: row.requestedBy.role,
      detail: `${row.block.code} (${row.targetYear}-${String(row.targetMonth).padStart(2, "0")}): ${decimalToNumber(row.predictedTbsTon).toFixed(1)} ton`,
      timestamp: row.generatedAt.toISOString(),
    });
  }

  for (const row of params) {
    entries.push({
      id: `ops-${row.id}`,
      category: "OPERATIONS",
      action: "Pembaruan Parameter Operasional",
      actorName: row.updatedBy.name,
      actorRole: row.updatedBy.role,
      detail: `${row.name} (${row.workingDaysPerMonth} hr/bln, buffer ${decimalToNumber(row.bufferPercent)}%)`,
      timestamp: row.updatedAt.toISOString(),
    });
  }

  return entries
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, limit);
}
