import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

const CSV_TEMPLATE = [
  "block_code,year,month,harvest_area_ha,tbs_ton,bunch_count,avg_bunch_weight_kg,rainfall_mm,rain_days,fertilizer_kg,dataset_source",
  "AFD1-B01,2025,10,42.50,86.20,5380,16.02,215.0,13,4200,Simulasi Demo",
  "AFD1-B02,2025,10,38.00,75.10,4814,15.60,215.0,13,3800,Simulasi Demo",
].join("\n");

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  return new NextResponse(CSV_TEMPLATE, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="agroplan-production-template.csv"',
    },
  });
}
