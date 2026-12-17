import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireRole } from "@/server/auth/guards";
import { importProductionCsv } from "@/server/services/production.service";

const MAX_CSV_BYTES = 5 * 1024 * 1024;

const JsonImportSchema = z.object({
  csvText: z.string().min(1, "Konten CSV tidak boleh kosong"),
  fileName: z.string().max(160).optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  const guard = await requireRole(["ADMIN", "PETUGAS_PENCATAT"]);
  if (!guard.ok) return guard.response;

  const contentType = request.headers.get("content-type") ?? "";
  let csvText = "";
  let fileName: string | undefined;

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "File CSV wajib diunggah pada field 'file'.",
            details: null,
          },
        },
        { status: 400 },
      );
    }
    if (file.size > MAX_CSV_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Ukuran file CSV maksimal 5 MB.",
            details: null,
          },
        },
        { status: 400 },
      );
    }
    fileName = file.name;
    csvText = await file.text();
  } else {
    const body: unknown = await request.json().catch(() => null);
    const parsed = JsonImportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "Payload impor CSV tidak valid.",
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 },
      );
    }
    csvText = parsed.data.csvText;
    fileName = parsed.data.fileName;
  }

  const summary = await importProductionCsv({
    recordedById: guard.user.id,
    csvText,
    fileName,
  });

  return NextResponse.json({ success: true, data: summary }, { status: 201 });
}
