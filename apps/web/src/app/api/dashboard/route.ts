import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import { getDashboardSummary } from "@/server/services/dashboard.service";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  try {
    const summary = await getDashboardSummary();
    return NextResponse.json({ success: true, data: summary });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "DB_UNAVAILABLE",
          message:
            "Database PostgreSQL tidak dapat dijangkau. Periksa DATABASE_URL di apps/web/.env dan pastikan database aktif.",
          details: null,
        },
      },
      { status: 503 },
    );
  }
}
