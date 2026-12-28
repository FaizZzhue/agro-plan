import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import { getReconciliationPreview } from "@/server/services/reconciliation.service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const now = new Date();
  const year = Number(request.nextUrl.searchParams.get("year") ?? now.getFullYear());
  const month = Number(request.nextUrl.searchParams.get("month") ?? now.getMonth() + 1);

  const data = await getReconciliationPreview(
    Number.isInteger(year) ? year : now.getFullYear(),
    Number.isInteger(month) && month >= 1 && month <= 12 ? month : now.getMonth() + 1,
  );
  return NextResponse.json({ success: true, data });
}
