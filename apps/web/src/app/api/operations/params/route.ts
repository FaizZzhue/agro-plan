import { NextRequest, NextResponse } from "next/server";
import { OperationalParamSchema } from "@/schemas/operations";
import { requireRole } from "@/server/auth/guards";
import {
  getOperationsOverview,
  updateOperationalParam,
} from "@/server/services/operations.service";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const overview = await getOperationsOverview();
  return NextResponse.json({
    success: true,
    data: {
      activeParam: overview.activeParam,
      effectiveParams: overview.effectiveParams,
      history: overview.paramHistory,
    },
  });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = OperationalParamSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Parameter operasional tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const saved = await updateOperationalParam({
    updatedById: guard.user.id,
    input: parsed.data,
  });

  return NextResponse.json({ success: true, data: saved }, { status: 201 });
}
