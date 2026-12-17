import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getModelVersions } from "@/server/services/model.service";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const models = await getModelVersions();
  return NextResponse.json({ success: true, data: models });
}
