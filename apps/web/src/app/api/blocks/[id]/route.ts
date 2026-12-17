import { NextRequest, NextResponse } from "next/server";
import { UpdateBlockSchema } from "@/schemas/block";
import { requireRole } from "@/server/auth/guards";
import { archiveBlock, editBlock } from "@/server/services/block.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA"]);
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const parsed = UpdateBlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data pembaruan blok tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await editBlock(id, parsed.data);
  if (!outcome.ok) {
    return NextResponse.json(
      {
        success: false,
        error: { code: outcome.code, message: outcome.message, details: null },
      },
      { status: outcome.status },
    );
  }

  return NextResponse.json({ success: true, data: outcome.data });
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN"]);
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const outcome = await archiveBlock(id);
  if (!outcome.ok) {
    return NextResponse.json(
      {
        success: false,
        error: { code: outcome.code, message: outcome.message, details: null },
      },
      { status: outcome.status },
    );
  }

  return NextResponse.json({ success: true, data: outcome.data });
}
