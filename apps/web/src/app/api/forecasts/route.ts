import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getForecastHistory } from "@/server/services/forecast.service";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const history = await getForecastHistory(60);
  return NextResponse.json({ success: true, data: history });
}
