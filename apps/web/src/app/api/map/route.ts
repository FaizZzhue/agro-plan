import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import { getPlantationMapData } from "@/server/services/map.service";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  try {
    const data = await getPlantationMapData();
    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "DB_UNAVAILABLE",
          message:
            "Database PostgreSQL tidak dapat dijangkau saat memuat data peta blok.",
          details: null,
        },
      },
      { status: 503 },
    );
  }
}
