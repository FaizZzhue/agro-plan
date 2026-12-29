import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  CreateHarvesterSchema,
  CreateTruckSchema,
  UpdateTariffSchema,
} from "@/schemas/daily-ops";
import { requireRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";
import {
  createHarvester,
  createTruck,
  getMasterOpsData,
  saveOperationalTariff,
  toggleMasterEntity,
} from "@/server/services/master-ops.service";

const ToggleSchema = z.object({
  entity: z.enum(["harvester", "truck"]),
  id: z.string().min(1),
  isActive: z.boolean(),
});

export async function GET(): Promise<NextResponse> {
  const guard = await requireRole(ALL_ROLES);
  if (!guard.ok) return guard.response;

  const data = await getMasterOpsData();
  return NextResponse.json({ success: true, data });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN"]);
  if (!guard.ok) return guard.response;

  const body = (await request.json().catch(() => null)) as {
    entity?: string;
    payload?: unknown;
  } | null;

  if (body?.entity === "harvester") {
    const parsed = CreateHarvesterSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Data pemanen tidak valid.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }
    const res = await createHarvester(parsed.data);
    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: { code: "CONFLICT", message: res.message, details: null } },
        { status: res.status },
      );
    }
    return NextResponse.json({ success: true, data: res.data }, { status: 201 });
  }

  if (body?.entity === "truck") {
    const parsed = CreateTruckSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Data truk tidak valid.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }
    const res = await createTruck(parsed.data);
    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: { code: "CONFLICT", message: res.message, details: null } },
        { status: res.status },
      );
    }
    return NextResponse.json({ success: true, data: res.data }, { status: 201 });
  }

  if (body?.entity === "tariff") {
    const parsed = UpdateTariffSchema.safeParse(body.payload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Data tarif operasional tidak valid.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }
    const saved = await saveOperationalTariff(parsed.data, guard.user.id);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  }

  return NextResponse.json(
    {
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Entitas master-ops tidak dikenal.", details: null },
    },
    { status: 400 },
  );
}

export async function PATCH(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN"]);
  if (!guard.ok) return guard.response;

  const body: unknown = await request.json().catch(() => null);
  const parsed = ToggleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: { code: "VALIDATION_ERROR", message: "Payload pembaruan status tidak valid.", details: null },
      },
      { status: 400 },
    );
  }

  const updated = await toggleMasterEntity(
    parsed.data.entity,
    parsed.data.id,
    parsed.data.isActive,
  );
  return NextResponse.json({ success: true, data: updated });
}
