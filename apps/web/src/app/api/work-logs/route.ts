import { NextRequest, NextResponse } from "next/server";
import { BatchWorkLogSchema } from "@/schemas/daily-ops";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import {
  listHarvestWorkLogs,
  saveBatchWorkLogs,
} from "@/server/services/worklog.service";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const logs = await listHarvestWorkLogs(120);
  return NextResponse.json({ success: true, data: logs });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "SUPERVISOR", "PETUGAS_PENCATAT"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = BatchWorkLogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Data log jam kerja pemanen tidak valid.",
          details: parsed.error.flatten().fieldErrors,
        },
      },
      { status: 400 },
    );
  }

  const saved = await saveBatchWorkLogs(parsed.data, guard.user.id);
  return NextResponse.json({ success: true, data: saved }, { status: 201 });
}
