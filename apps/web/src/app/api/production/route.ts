import { NextRequest, NextResponse } from "next/server";
import { CreateProductionSchema } from "@/schemas/production";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import {
  getProductionRecords,
  saveManualProduction,
} from "@/server/services/production.service";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const { searchParams } = request.nextUrl;
  const yearParam = searchParams.get("year");
  const parsedYear = yearParam ? Number(yearParam) : undefined;

  const records = await getProductionRecords({
    blockId: searchParams.get("blockId")?.trim() || undefined,
    year: Number.isInteger(parsedYear) ? parsedYear : undefined,
    limit: 120,
  });

  return NextResponse.json({ success: true, data: records });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PETUGAS_PENCATAT"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = CreateProductionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data produksi bulanan tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await saveManualProduction({
    recordedById: guard.user.id,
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
