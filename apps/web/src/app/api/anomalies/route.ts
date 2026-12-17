import { NextRequest, NextResponse } from "next/server";
import type { AnomalySeverity, AnomalyStatus } from "@prisma/client";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import { getAnomalies } from "@/server/services/anomaly.service";

const VALID_STATUSES = new Set<AnomalyStatus>([
  "OPEN",
  "CONFIRMED_VALID",
  "REJECTED",
]);
const VALID_SEVERITIES = new Set<AnomalySeverity>(["LOW", "MEDIUM", "HIGH"]);

export async function GET(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const { searchParams } = request.nextUrl;
  const rawStatus = searchParams.get("status") as AnomalyStatus | null;
  const rawSeverity = searchParams.get("severity") as AnomalySeverity | null;

  const anomalies = await getAnomalies({
    status: rawStatus && VALID_STATUSES.has(rawStatus) ? rawStatus : undefined,
    severity:
      rawSeverity && VALID_SEVERITIES.has(rawSeverity)
        ? rawSeverity
        : undefined,
  });

  return NextResponse.json({ success: true, data: anomalies });
}
