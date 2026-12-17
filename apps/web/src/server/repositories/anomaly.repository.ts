import type { AnomalySeverity, AnomalyStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type AnomalyListFilter = {
  status?: AnomalyStatus;
  severity?: AnomalySeverity;
  limit?: number;
};

export async function listAnomalyFlags(filter: AnomalyListFilter) {
  return prisma.anomalyFlag.findMany({
    where: {
      ...(filter.status ? { status: filter.status } : {}),
      ...(filter.severity ? { severity: filter.severity } : {}),
    },
    include: {
      productionRecord: {
        include: {
          block: { select: { id: true, code: true, name: true, afdeling: true } },
        },
      },
      reviewedBy: { select: { id: true, name: true, role: true } },
    },
    orderBy: [{ status: "asc" }, { detectedAt: "desc" }],
    take: filter.limit ?? 100,
  });
}

export async function upsertDetectedAnomalies(
  anomalies: readonly {
    recordId: string;
    anomalyScore: number;
    severity: AnomalySeverity;
    reasonSummary: string;
  }[],
): Promise<number> {
  if (anomalies.length === 0) return 0;

  const existingRecords = await prisma.productionRecord.findMany({
    where: { id: { in: anomalies.map((item) => item.recordId) } },
    select: { id: true },
  });
  const validIds = new Set(existingRecords.map((row) => row.id));
  const filtered = anomalies.filter((item) => validIds.has(item.recordId));

  await prisma.$transaction(
    filtered.map((item) =>
      prisma.anomalyFlag.upsert({
        where: { productionRecordId: item.recordId },
        update: {
          anomalyScore: item.anomalyScore,
          severity: item.severity,
          reasonSummary: item.reasonSummary,
          detectedAt: new Date(),
        },
        create: {
          productionRecordId: item.recordId,
          anomalyScore: item.anomalyScore,
          severity: item.severity,
          status: "OPEN",
          reasonSummary: item.reasonSummary,
        },
      }),
    ),
  );

  return filtered.length;
}

export async function reviewAnomalyFlag(params: {
  flagId: string;
  reviewerId: string;
  status: "CONFIRMED_VALID" | "REJECTED";
  reviewNote?: string;
  correctedTbsTon?: number;
}) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.anomalyFlag.findUnique({
      where: { id: params.flagId },
      select: { id: true, productionRecordId: true },
    });
    if (!existing) return null;

    if (params.correctedTbsTon !== undefined) {
      await tx.productionRecord.update({
        where: { id: existing.productionRecordId },
        data: { tbsTon: params.correctedTbsTon },
      });
    }

    return tx.anomalyFlag.update({
      where: { id: params.flagId },
      data: {
        status: params.status,
        reviewedById: params.reviewerId,
        reviewedAt: new Date(),
        reviewNote: params.reviewNote ?? null,
      },
      include: {
        productionRecord: {
          include: {
            block: { select: { id: true, code: true, name: true } },
          },
        },
        reviewedBy: { select: { id: true, name: true, role: true } },
      },
    });
  });
}
