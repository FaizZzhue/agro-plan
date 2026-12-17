import { NextResponse } from "next/server";
import { mlClient } from "@/lib/ml-client";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function checkDatabaseStatus(): Promise<"ok" | "unavailable"> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return "ok";
  } catch {
    return "unavailable";
  }
}

export async function GET(): Promise<NextResponse> {
  const [databaseStatus, mlResult] = await Promise.all([
    checkDatabaseStatus(),
    mlClient.checkHealth(),
  ]);

  const mlStatus = mlResult.ok ? "ok" : "unavailable";
  const overallHealthy = databaseStatus === "ok";

  return NextResponse.json(
    {
      success: true,
      data: {
        status: overallHealthy ? "ok" : "degraded",
        service: "agroplan-web",
        timestamp: new Date().toISOString(),
        dependencies: {
          database: databaseStatus,
          mlApi: {
            status: mlStatus,
            loadedModelVersion: mlResult.ok
              ? mlResult.data.loadedModelVersion
              : null,
          },
        },
      },
    },
    { status: overallHealthy ? 200 : 503 },
  );
}
