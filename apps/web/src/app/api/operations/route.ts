import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getOperationsOverview } from "@/server/services/operations.service";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const overview = await getOperationsOverview();
  return NextResponse.json({ success: true, data: overview });
}
