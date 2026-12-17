import { NextRequest, NextResponse } from "next/server";
import { CreateBlockSchema } from "@/schemas/block";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import { createNewBlock, getBlocks } from "@/server/services/block.service";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const { searchParams } = request.nextUrl;
  const blocks = await getBlocks({
    search: searchParams.get("search")?.trim() || undefined,
    afdeling: searchParams.get("afdeling")?.trim() || undefined,
    includeInactive: searchParams.get("includeInactive") === "true",
  });

  return NextResponse.json({ success: true, data: blocks });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = CreateBlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data blok tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await createNewBlock(parsed.data);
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
