import { NextRequest, NextResponse } from "next/server";
import { TrainModelSchema } from "@/schemas/model";
import { requireRole } from "@/server/auth/guards";
import { triggerModelTraining } from "@/server/services/model.service";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => ({}));
  const parsed = TrainModelSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Parameter pelatihan model tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await triggerModelTraining({
    trainedById: guard.user.id,
    trainRatio: parsed.data.trainRatio,
  });

  if (!outcome.ok) {
    return NextResponse.json(
      {
        success: false,
        error: { code: outcome.code, message: outcome.message, details: null },
      },
      { status: outcome.status },
    );
  }

  return NextResponse.json(
    { success: true, data: outcome.data },
    { status: 201 },
  );
}
