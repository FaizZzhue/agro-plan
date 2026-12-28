import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getSystemAuditFeed } from "@/server/services/audit.service";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PENGELOLA"]);
  if (!guard.ok) return guard.response;

  try {
    const logs = await getSystemAuditFeed(60);
    return NextResponse.json({ success: true, data: logs });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "DB_UNAVAILABLE",
          message: "Database tidak dapat dijangkau saat memuat log audit.",
          details: null,
        },
      },
      { status: 503 },
    );
  }
}
