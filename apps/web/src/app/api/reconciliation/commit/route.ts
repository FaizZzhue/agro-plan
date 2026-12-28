import { NextRequest, NextResponse } from "next/server";
import { CommitReconciliationSchema } from "@/schemas/daily-ops";
import { requireRole } from "@/server/auth/guards";
import { commitMonthlyReconciliation } from "@/server/services/reconciliation.service";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = CommitReconciliationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Periode rekonsiliasi tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await commitMonthlyReconciliation({
    year: parsed.data.year,
    month: parsed.data.month,
    blockIds: parsed.data.blockIds,
    committedById: guard.user.id,
  });

  if (!outcome.ok) {
    return NextResponse.json(
      { success: false, error: { code: "UNPROCESSABLE", message: outcome.message, details: null } },
      { status: outcome.status },
    );
  }

  return NextResponse.json({ success: true, data: outcome.data }, { status: 201 });
}
