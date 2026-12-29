import { NextRequest, NextResponse } from "next/server";
import type { WeighTicketStatus } from "@prisma/client";
import { CreateWeighTicketStage1Schema } from "@/schemas/daily-ops";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import {
  createWeighTicketStage1,
  listWeighTickets,
} from "@/server/services/weighbridge.service";

const VALID_STATUSES = new Set<WeighTicketStatus>([
  "MENUNGGU_TARA",
  "PERLU_VERIFIKASI",
  "TERVERIFIKASI",
  "DITOLAK",
]);

export async function GET(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const rawStatus = request.nextUrl.searchParams.get("status") as WeighTicketStatus | null;
  const tickets = await listWeighTickets(
    rawStatus && VALID_STATUSES.has(rawStatus) ? rawStatus : undefined,
  );
  return NextResponse.json({ success: true, data: tickets });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PETUGAS_PENCATAT"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = CreateWeighTicketStage1Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data Timbang 1 (Bruto) tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const outcome = await createWeighTicketStage1(parsed.data, guard.user.id);
  if (!outcome.ok) {
    return NextResponse.json(
      { success: false, error: { code: "CONFLICT", message: outcome.message, details: null } },
      { status: outcome.status },
    );
  }

  return NextResponse.json({ success: true, data: outcome.data }, { status: 201 });
}
