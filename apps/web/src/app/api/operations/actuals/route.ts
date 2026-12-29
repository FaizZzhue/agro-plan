import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getActual30DayOperationalAverages } from "@/server/services/reconciliation.service";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const data = await getActual30DayOperationalAverages();
  return NextResponse.json({ success: true, data });
}
