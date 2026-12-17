import { NextRequest, NextResponse } from "next/server";
import { GenerateForecastSchema } from "@/schemas/forecast";
import { requireRole } from "@/server/auth/guards";
import { generateForecasts } from "@/server/services/forecast.service";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = GenerateForecastSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Parameter prediksi tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  if (parsed.data.mode === "single" && !parsed.data.blockId) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Pilih blok terlebih dahulu untuk prediksi tunggal.",
          details: null,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await generateForecasts({
    requestedById: guard.user.id,
    input: parsed.data,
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
