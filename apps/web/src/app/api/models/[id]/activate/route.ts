import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { setActiveModel } from "@/server/services/model.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  _request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA"]);
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const activated = await setActiveModel(id);
  if (!activated) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "NOT_FOUND",
          message: "Versi model tidak ditemukan.",
          details: null,
        },
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: activated });
}
