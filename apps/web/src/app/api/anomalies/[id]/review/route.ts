import { NextRequest, NextResponse } from "next/server";
import { ReviewAnomalySchema } from "@/schemas/anomaly";
import { requireRole } from "@/server/auth/guards";
import { reviewAnomaly } from "@/server/services/anomaly.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const parsed = ReviewAnomalySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data tinjauan anomali tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const updated = await reviewAnomaly({
    flagId: id,
    reviewerId: guard.user.id,
    input: parsed.data,
  });

  if (!updated) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "NOT_FOUND",
          message: "Flag anomali tidak ditemukan.",
          details: null,
        },
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: updated });
}
