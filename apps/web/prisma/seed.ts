import { PrismaClient, Role, AnomalySeverity, AnomalyStatus } from "@prisma/client";
import { hashPassword } from "../src/server/auth/password";

const prisma = new PrismaClient();

const DEFAULT_DEMO_PASSWORD =
  process.env.SEED_DEMO_PASSWORD?.trim() || "AgroPlan2026!";

const DEMO_USERS: readonly {
  email: string;
  name: string;
  role: Role;
}[] = [
  { email: "admin@agroplan.local", name: "Admin AgroPlan", role: "ADMIN" },
  {
    email: "pengelola@agroplan.local",
    name: "Pengelola Kebun",
    role: "PENGELOLA",
  },
  {
    email: "supervisor@agroplan.local",
    name: "Supervisor Afdeling",
    role: "SUPERVISOR",
  },
  {
    email: "petugas@agroplan.local",
    name: "Petugas Pencatat",
    role: "PETUGAS_PENCATAT",
  },
];

const DEMO_BLOCKS = [
  {
    code: "AFD1-B01",
    name: "Blok Sawit Utara 01 (Simulasi Demo)",
    afdeling: "Afdeling 1",
    areaHa: "42.50",
    plantingYear: 2014,
    palmCount: 5780,
    soilType: "Mineral Podsolik",
  },
  {
    code: "AFD1-B02",
    name: "Blok Sawit Utara 02 (Simulasi Demo)",
    afdeling: "Afdeling 1",
    areaHa: "38.00",
    plantingYear: 2015,
    palmCount: 5168,
    soilType: "Mineral Podsolik",
  },
  {
    code: "AFD2-B01",
    name: "Blok Sawit Tengah 01 (Simulasi Demo)",
    afdeling: "Afdeling 2",
    areaHa: "45.00",
    plantingYear: 2013,
    palmCount: 6120,
    soilType: "Aluvial",
  },
  {
    code: "AFD2-B02",
    name: "Blok Sawit Tengah 02 (Simulasi Demo)",
    afdeling: "Afdeling 2",
    areaHa: "40.25",
    plantingYear: 2016,
    palmCount: 5474,
    soilType: "Aluvial",
  },
  {
    code: "AFD3-B01",
    name: "Blok Sawit Selatan 01 (Simulasi Demo)",
    afdeling: "Afdeling 3",
    areaHa: "36.50",
    plantingYear: 2017,
    palmCount: 4964,
    soilType: "Gambut Dangkal",
  },
  {
    code: "AFD3-B02",
    name: "Blok Sawit Selatan 02 (Simulasi Demo)",
    afdeling: "Afdeling 3",
    areaHa: "41.00",
    plantingYear: 2015,
    palmCount: 5576,
    soilType: "Gambut Dangkal",
  },
] as const;

type DemoProductionSeed = {
  blockCode: string;
  year: number;
  month: number;
  harvestAreaHa: string;
  tbsTon: string;
  bunchCount: number;
  avgBunchWeightKg: string;
  rainfallMm: string;
  rainDays: number;
  fertilizerKg: string;
  anomaly?: {
    anomalyScore: number;
    severity: AnomalySeverity;
    status: AnomalyStatus;
    reasonSummary: string;
  };
};

const DEMO_PRODUCTIONS: readonly DemoProductionSeed[] = [
  {
    blockCode: "AFD1-B01",
    year: 2025,
    month: 7,
    harvestAreaHa: "42.50",
    tbsTon: "84.20",
    bunchCount: 5260,
    avgBunchWeightKg: "16.01",
    rainfallMm: "185.00",
    rainDays: 11,
    fertilizerKg: "4100.00",
  },
  {
    blockCode: "AFD1-B01",
    year: 2025,
    month: 8,
    harvestAreaHa: "42.50",
    tbsTon: "87.50",
    bunchCount: 5435,
    avgBunchWeightKg: "16.10",
    rainfallMm: "210.50",
    rainDays: 13,
    fertilizerKg: "4200.00",
  },
  {
    blockCode: "AFD1-B01",
    year: 2025,
    month: 9,
    harvestAreaHa: "42.50",
    tbsTon: "215.00",
    bunchCount: 13100,
    avgBunchWeightKg: "16.41",
    rainfallMm: "220.00",
    rainDays: 14,
    fertilizerKg: "4200.00",
    anomaly: {
      anomalyScore: -0.241,
      severity: "HIGH",
      status: "OPEN",
      reasonSummary:
        "[Simulasi Demo] Tonase TBS per hektare (5,06 ton/ha) jauh melampaui rentang normal blok (1,8–2,3 ton/ha).",
    },
  },
  {
    blockCode: "AFD1-B02",
    year: 2025,
    month: 7,
    harvestAreaHa: "38.00",
    tbsTon: "74.10",
    bunchCount: 4780,
    avgBunchWeightKg: "15.50",
    rainfallMm: "185.00",
    rainDays: 11,
    fertilizerKg: "3750.00",
  },
  {
    blockCode: "AFD1-B02",
    year: 2025,
    month: 8,
    harvestAreaHa: "38.00",
    tbsTon: "76.80",
    bunchCount: 4920,
    avgBunchWeightKg: "15.61",
    rainfallMm: "210.50",
    rainDays: 13,
    fertilizerKg: "3800.00",
  },
  {
    blockCode: "AFD2-B01",
    year: 2025,
    month: 8,
    harvestAreaHa: "45.00",
    tbsTon: "94.50",
    bunchCount: 5720,
    avgBunchWeightKg: "16.52",
    rainfallMm: "205.00",
    rainDays: 12,
    fertilizerKg: "4500.00",
  },
  {
    blockCode: "AFD2-B01",
    year: 2025,
    month: 9,
    harvestAreaHa: "45.00",
    tbsTon: "12.40",
    bunchCount: 780,
    avgBunchWeightKg: "15.90",
    rainfallMm: "215.00",
    rainDays: 13,
    fertilizerKg: "4500.00",
    anomaly: {
      anomalyScore: -0.189,
      severity: "MEDIUM",
      status: "OPEN",
      reasonSummary:
        "[Simulasi Demo] Penurunan produksi drastis (0,28 ton/ha) tanpa penurunan luas panen efektif.",
    },
  },
  {
    blockCode: "AFD3-B01",
    year: 2025,
    month: 9,
    harvestAreaHa: "36.50",
    tbsTon: "68.90",
    bunchCount: 4590,
    avgBunchWeightKg: "15.01",
    rainfallMm: "230.00",
    rainDays: 15,
    fertilizerKg: "3600.00",
  },
];

async function seedUsers(): Promise<Map<Role, string>> {
  const passwordHash = await hashPassword(DEFAULT_DEMO_PASSWORD);
  const roleMap = new Map<Role, string>();

  for (const account of DEMO_USERS) {
    const user = await prisma.user.upsert({
      where: { email: account.email },
      update: {
        name: account.name,
        role: account.role,
        isActive: true,
      },
      create: {
        email: account.email,
        name: account.name,
        role: account.role,
        passwordHash,
        isActive: true,
      },
    });
    roleMap.set(account.role, user.id);
  }

  return roleMap;
}

async function seedBlocks(): Promise<Map<string, string>> {
  const blockMap = new Map<string, string>();

  for (const block of DEMO_BLOCKS) {
    const saved = await prisma.block.upsert({
      where: { code: block.code },
      update: {
        name: block.name,
        afdeling: block.afdeling,
        areaHa: block.areaHa,
        plantingYear: block.plantingYear,
        palmCount: block.palmCount,
        soilType: block.soilType,
        isActive: true,
      },
      create: {
        ...block,
        isActive: true,
      },
    });
    blockMap.set(block.code, saved.id);
  }

  return blockMap;
}

async function seedProductionAndAnomalies(
  blockMap: Map<string, string>,
  recorderId: string,
): Promise<void> {
  for (const entry of DEMO_PRODUCTIONS) {
    const blockId = blockMap.get(entry.blockCode);
    if (!blockId) continue;

    const record = await prisma.productionRecord.upsert({
      where: {
        blockId_year_month: {
          blockId,
          year: entry.year,
          month: entry.month,
        },
      },
      update: {
        harvestAreaHa: entry.harvestAreaHa,
        tbsTon: entry.tbsTon,
        bunchCount: entry.bunchCount,
        avgBunchWeightKg: entry.avgBunchWeightKg,
        rainfallMm: entry.rainfallMm,
        rainDays: entry.rainDays,
        fertilizerKg: entry.fertilizerKg,
        extraFeatures: { datasetTag: "simulasi-demo" },
      },
      create: {
        blockId,
        recordedById: recorderId,
        year: entry.year,
        month: entry.month,
        harvestAreaHa: entry.harvestAreaHa,
        tbsTon: entry.tbsTon,
        bunchCount: entry.bunchCount,
        avgBunchWeightKg: entry.avgBunchWeightKg,
        rainfallMm: entry.rainfallMm,
        rainDays: entry.rainDays,
        fertilizerKg: entry.fertilizerKg,
        extraFeatures: { datasetTag: "simulasi-demo" },
        sourceType: "MANUAL",
      },
    });

    if (entry.anomaly) {
      await prisma.anomalyFlag.upsert({
        where: { productionRecordId: record.id },
        update: {
          anomalyScore: entry.anomaly.anomalyScore,
          severity: entry.anomaly.severity,
          reasonSummary: entry.anomaly.reasonSummary,
        },
        create: {
          productionRecordId: record.id,
          anomalyScore: entry.anomaly.anomalyScore,
          severity: entry.anomaly.severity,
          status: entry.anomaly.status,
          reasonSummary: entry.anomaly.reasonSummary,
        },
      });
    }
  }
}

async function seedDefaultOperationalParam(adminId: string): Promise<void> {
  const existing = await prisma.operationalParam.findFirst({
    where: { name: "Standar Operasional Default (Simulasi Demo)" },
  });

  if (existing) {
    return;
  }

  await prisma.operationalParam.create({
    data: {
      name: "Standar Operasional Default (Simulasi Demo)",
      effectiveFrom: new Date("2025-01-01T00:00:00.000Z"),
      harvesterCapacityTonPerDay: "1.50",
      workingDaysPerMonth: 24,
      truckCapacityTon: "7.00",
      tripsPerTruckPerDay: 3,
      bufferPercent: "10.00",
      isActive: true,
      updatedById: adminId,
    },
  });
}

async function main(): Promise<void> {
  const roleMap = await seedUsers();
  const adminId = roleMap.get("ADMIN");
  const recorderId = roleMap.get("PETUGAS_PENCATAT");

  if (!adminId || !recorderId) {
    throw new Error("Required demo roles were not created during seed.");
  }

  const blockMap = await seedBlocks();
  await seedProductionAndAnomalies(blockMap, recorderId);
  await seedDefaultOperationalParam(adminId);

  console.info(
    `AgroPlan seed complete: ${DEMO_USERS.length} users, ${DEMO_BLOCKS.length} blocks (Simulasi Demo), ${DEMO_PRODUCTIONS.length} production records.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error("AgroPlan seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
