import { NextRequest, NextResponse } from "next/server";
import { PatchWeighTicketSchema } from "@/schemas/daily-ops";
import { requireRole } from "@/server/auth/guards";
import {
  completeWeighTicketStage2,
  verifyWeighTicket,
} from "@/server/services/weighbridge.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null);
  const parsed = PatchWeighTicketSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Payload pembaruan tiket tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const { id } = await context.params;

  if (parsed.data.action === "COMPLETE_TARA") {
    const guard = await requireRole(["ADMIN", "PETUGAS_PENCATAT"]);
    if (!guard.ok) return guard.response;

    const outcome = await completeWeighTicketStage2(id, parsed.data);
    if (!outcome.ok) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: outcome.message, details: null } },
        { status: outcome.status },
      );
    }
    return NextResponse.json({ success: true, data: outcome.data });
  }

  const guard = await requireRole(["ADMIN", "SUPERVISOR"]);
  if (!guard.ok) return guard.response;

  const outcome = await verifyWeighTicket(id, parsed.data, guard.user.id);
  if (!outcome.ok) {
    return NextResponse.json(
      { success: false, error: { code: "NOT_FOUND", message: outcome.message, details: null } },
      { status: outcome.status },
    );
  }
  return NextResponse.json({ success: true, data: outcome.data });
}
