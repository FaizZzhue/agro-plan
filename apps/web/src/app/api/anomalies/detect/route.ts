import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { runAnomalyDetectionScan } from "@/server/services/anomaly.service";

export async function POST(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const summary = await runAnomalyDetectionScan();
  const status = summary.status === "PENDING_ML_UNAVAILABLE" ? 503 : 200;

  return NextResponse.json({ success: true, data: summary }, { status });
}
