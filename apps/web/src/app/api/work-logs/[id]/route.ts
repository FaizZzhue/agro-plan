import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { verifyWorkLog } from "@/server/services/worklog.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  _request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const updated = await verifyWorkLog(id, guard.user.id);
  if (!updated) {
    return NextResponse.json(
      { success: false, error: { code: "NOT_FOUND", message: "Log kerja tidak ditemukan.", details: null } },
      { status: 404 },
    );
  }
  return NextResponse.json({ success: true, data: updated });
}
