import {
  PrismaClient,
  Role,
  AnomalySeverity,
  AnomalyStatus,
  WeighTicketStatus,
  AttendanceStatus,
} from "@prisma/client";
import { hashPassword } from "../src/server/auth/password";

const prisma = new PrismaClient();

const DEFAULT_DEMO_PASSWORD =
  process.env.SEED_DEMO_PASSWORD?.trim() || "AgroPlan2026!";

const DEMO_USERS: readonly {
  email: string;
  name: string;
  role: Role;
}[] = [
  {
    email: "admin@agroplan.local",
    name: "Admin & Pengelola Kebun",
    role: "ADMIN",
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

async function seedMasterOpsAndDailyLogs(
  blockMap: Map<string, string>,
  adminId: string,
  supervisorId: string,
  recorderId: string,
): Promise<void> {
  const harvesterSeeds = [
    { employeeCode: "PMN-001", name: "Budi Santoso", afdeling: "Afdeling 1", phone: "0812-7001-0001" },
    { employeeCode: "PMN-002", name: "Slamet Riyadi", afdeling: "Afdeling 1", phone: "0812-7001-0002" },
    { employeeCode: "PMN-003", name: "Hendro Wijaya", afdeling: "Afdeling 2", phone: "0812-7001-0003" },
    { employeeCode: "PMN-004", name: "Agus Pratama", afdeling: "Afdeling 2", phone: "0812-7001-0004" },
    { employeeCode: "PMN-005", name: "Rizki Ramadhan", afdeling: "Afdeling 3", phone: "0812-7001-0005" },
    { employeeCode: "PMN-006", name: "Dedi Kurniawan", afdeling: "Afdeling 3", phone: "0812-7001-0006" },
  ];

  const harvesterMap = new Map<string, string>();
  for (const h of harvesterSeeds) {
    const saved = await prisma.harvester.upsert({
      where: { employeeCode: h.employeeCode },
      update: { name: h.name, afdeling: h.afdeling, phone: h.phone, isActive: true },
      create: { ...h, isActive: true },
    });
    harvesterMap.set(h.employeeCode, saved.id);
  }

  const truckSeeds = [
    { plateNumber: "BM 8101 AP", driverName: "Joko Susilo", capacityTon: "8.00", standardTareKg: "3450.00" },
    { plateNumber: "BM 8102 AP", driverName: "Wahyu Hidayat", capacityTon: "7.50", standardTareKg: "3300.00" },
    { plateNumber: "BM 8103 AP", driverName: "Arif Rahman", capacityTon: "8.50", standardTareKg: "3600.00" },
  ];

  const truckMap = new Map<string, string>();
  for (const t of truckSeeds) {
    const saved = await prisma.truck.upsert({
      where: { plateNumber: t.plateNumber },
      update: {
        driverName: t.driverName,
        capacityTon: t.capacityTon,
        standardTareKg: t.standardTareKg,
        isActive: true,
      },
      create: { ...t, isActive: true },
    });
    truckMap.set(t.plateNumber, saved.id);
  }

  const existingTariff = await prisma.operationalTariff.findFirst({
    where: { name: "Tarif Ilustratif Simulasi Kebun 2026" },
  });
  if (!existingTariff) {
    await prisma.operationalTariff.create({
      data: {
        name: "Tarif Ilustratif Simulasi Kebun 2026",
        dailyBasisKg: "1000.00",
        baseDailyWageIdr: "145000.00",
        excessBonusPerKgIdr: "160.00",
        looseFruitBonusPerKgIdr: "350.00",
        varianceAlertPct: "5.00",
        tareDeviationAlertKg: "250.00",
        isActive: true,
        updatedById: adminId,
      },
    });
  }

  const now = new Date();
  const daysAgo = (d: number, hour = 9) => {
    const dt = new Date(now);
    dt.setUTCDate(dt.getUTCDate() - d);
    dt.setUTCHours(hour, 0, 0, 0);
    return dt;
  };

  const b1 = blockMap.get("AFD1-B01");
  const b2 = blockMap.get("AFD1-B02");
  const b3 = blockMap.get("AFD2-B01");
  const t1 = truckMap.get("BM 8101 AP");
  const t2 = truckMap.get("BM 8102 AP");
  const t3 = truckMap.get("BM 8103 AP");

  if (b1 && b2 && b3 && t1 && t2 && t3) {
    const ticketSeeds: Array<{
      ticketNumber: string;
      spbNumber: string;
      blockId: string;
      truckId: string;
      daysBack: number;
      brutoKg: string;
      taraKg: string | null;
      refaksiPct: string;
      deductionKg: string | null;
      nettoKg: string | null;
      bunchCount: number;
      bjrKg: string | null;
      tphEstimateKg: string;
      varianceKg: string | null;
      variancePct: string | null;
      restanKg: string;
      millWaitMinutes: number | null;
      status: WeighTicketStatus;
      note?: string;
    }> = [
      {
        ticketNumber: "WB-2026-001",
        spbNumber: "SPB-001",
        blockId: b1,
        truckId: t1,
        daysBack: 0,
        brutoKg: "11200.00",
        taraKg: null,
        refaksiPct: "0.00",
        deductionKg: null,
        nettoKg: null,
        bunchCount: 480,
        bjrKg: null,
        tphEstimateKg: "7700.00",
        varianceKg: null,
        variancePct: null,
        restanKg: "0.00",
        millWaitMinutes: null,
        status: "MENUNGGU_TARA",
      },
      {
        ticketNumber: "WB-2026-002",
        spbNumber: "SPB-002",
        blockId: b2,
        truckId: t2,
        daysBack: 0,
        brutoKg: "10540.00",
        taraKg: null,
        refaksiPct: "0.00",
        deductionKg: null,
        nettoKg: null,
        bunchCount: 455,
        bjrKg: null,
        tphEstimateKg: "7200.00",
        varianceKg: null,
        variancePct: null,
        restanKg: "350.00",
        millWaitMinutes: null,
        status: "MENUNGGU_TARA",
      },
      {
        ticketNumber: "WB-2026-003",
        spbNumber: "SPB-003",
        blockId: b1,
        truckId: t1,
        daysBack: 1,
        brutoKg: "10650.00",
        taraKg: "3450.00",
        refaksiPct: "3.00",
        deductionKg: "216.00",
        nettoKg: "6984.00",
        bunchCount: 440,
        bjrKg: "15.87",
        tphEstimateKg: "7850.00",
        varianceKg: "-866.00",
        variancePct: "-11.03",
        restanKg: "820.00",
        millWaitMinutes: 95,
        status: "PERLU_VERIFIKASI",
        note: "Selisih taksasi TPH -11,03% melebihi ambang 5%.",
      },
      {
        ticketNumber: "WB-2026-004",
        spbNumber: "SPB-004",
        blockId: b3,
        truckId: t3,
        daysBack: 2,
        brutoKg: "11800.00",
        taraKg: "3980.00",
        refaksiPct: "2.50",
        deductionKg: "195.50",
        nettoKg: "7624.50",
        bunchCount: 470,
        bjrKg: "16.22",
        tphEstimateKg: "7700.00",
        varianceKg: "-75.50",
        variancePct: "-0.98",
        restanKg: "1150.00",
        millWaitMinutes: 140,
        status: "PERLU_VERIFIKASI",
        note: "Deviasi tara truk +380 kg dari tara standar (3600 kg).",
      },
      ...Array.from({ length: 6 }, (_, i) => ({
        ticketNumber: `WB-2026-00${i + 5}`,
        spbNumber: `SPB-00${i + 5}`,
        blockId: i % 3 === 0 ? b1 : i % 3 === 1 ? b2 : b3,
        truckId: i % 3 === 0 ? t1 : i % 3 === 1 ? t2 : t3,
        daysBack: i + 2,
        brutoKg: String((10800 + i * 180).toFixed(2)),
        taraKg: i % 3 === 0 ? "3450.00" : i % 3 === 1 ? "3300.00" : "3600.00",
        refaksiPct: "2.00",
        deductionKg: String(((7350 + i * 140) * 0.02).toFixed(2)),
        nettoKg: String(((7350 + i * 140) * 0.98).toFixed(2)),
        bunchCount: 460 + i * 8,
        bjrKg: "15.85",
        tphEstimateKg: String((7300 + i * 135).toFixed(2)),
        varianceKg: "-95.00",
        variancePct: "-1.28",
        restanKg: i === 4 ? "640.00" : "0.00",
        millWaitMinutes: 45 + i * 12,
        status: "TERVERIFIKASI" as WeighTicketStatus,
      })),
    ];

    for (const tk of ticketSeeds) {
      const ticketDate = daysAgo(tk.daysBack, 8);
      const arrived = tk.millWaitMinutes !== null ? daysAgo(tk.daysBack, 10) : null;
      const unloaded =
        arrived && tk.millWaitMinutes !== null
          ? new Date(arrived.getTime() + tk.millWaitMinutes * 60_000)
          : null;

      await prisma.weighTicket.upsert({
        where: { ticketNumber: tk.ticketNumber },
        update: {},
        create: {
          ticketNumber: tk.ticketNumber,
          spbNumber: tk.spbNumber,
          blockId: tk.blockId,
          truckId: tk.truckId,
          recordedById: recorderId,
          verifiedById: tk.status === "TERVERIFIKASI" ? supervisorId : null,
          ticketDate,
          brutoKg: tk.brutoKg,
          taraKg: tk.taraKg,
          refaksiPct: tk.refaksiPct,
          deductionKg: tk.deductionKg,
          nettoKg: tk.nettoKg,
          bunchCount: tk.bunchCount,
          bjrKg: tk.bjrKg,
          tphEstimateKg: tk.tphEstimateKg,
          varianceKg: tk.varianceKg,
          variancePct: tk.variancePct,
          restanKg: tk.restanKg,
          departedAt: daysAgo(tk.daysBack, 9),
          arrivedMillAt: arrived,
          unloadedAt: unloaded,
          millWaitMinutes: tk.millWaitMinutes,
          status: tk.status,
          verificationNote: tk.note ?? null,
          verifiedAt: tk.status === "TERVERIFIKASI" ? daysAgo(tk.daysBack, 15) : null,
        },
      });
    }
  }

  // 16 HarvestWorkLog rows across 4 recent days
  const blockIds = [b1, b2, b3].filter((v): v is string => Boolean(v));
  const harvesterCodes = ["PMN-001", "PMN-002", "PMN-003", "PMN-004"];
  for (let dayOffset = 1; dayOffset <= 4; dayOffset++) {
    const workDate = daysAgo(dayOffset, 0);
    for (let idx = 0; idx < harvesterCodes.length; idx++) {
      const hId = harvesterMap.get(harvesterCodes[idx]!);
      const bId = blockIds[idx % blockIds.length];
      if (!hId || !bId) continue;

      const isAbsent = dayOffset === 2 && idx === 3;
      const attendance: AttendanceStatus = isAbsent ? "SAKIT" : "HADIR";
      const harvestedKg = isAbsent ? 0 : 1280 + idx * 140 + dayOffset * 35;
      const looseFruitKg = isAbsent ? 0 : 28 + idx * 5;
      const excessBasisKg = Math.max(0, harvestedKg - 1000);
      const estimatedWageIdr = isAbsent
        ? 0
        : 145000 + excessBasisKg * 160 + looseFruitKg * 350;

      await prisma.harvestWorkLog.upsert({
        where: {
          workDate_blockId_harvesterId: {
            workDate,
            blockId: bId,
            harvesterId: hId,
          },
        },
        update: {},
        create: {
          workDate,
          blockId: bId,
          harvesterId: hId,
          recordedById: recorderId,
          verifiedById: dayOffset > 1 ? supervisorId : null,
          attendance,
          startTime: isAbsent ? null : "07:00",
          endTime: isAbsent ? null : "15:00",
          breakMinutes: isAbsent ? 0 : 60,
          effectiveHours: isAbsent ? "0.00" : "7.00",
          bunchCount: isAbsent ? 0 : Math.round(harvestedKg / 16),
          harvestedKg: harvestedKg.toFixed(2),
          looseFruitKg: looseFruitKg.toFixed(2),
          basisKg: "1000.00",
          excessBasisKg: excessBasisKg.toFixed(2),
          estimatedWageIdr: estimatedWageIdr.toFixed(2),
          isVerified: dayOffset > 1,
          notes: isAbsent ? "Surat keterangan klinik kebun" : "Simulasi Demo",
        },
      });
    }
  }
}

async function main(): Promise<void> {
  const roleMap = await seedUsers();
  const adminId = roleMap.get("ADMIN");
  const supervisorId = roleMap.get("SUPERVISOR");
  const recorderId = roleMap.get("PETUGAS_PENCATAT");

  if (!adminId || !supervisorId || !recorderId) {
    throw new Error("Required demo roles were not created during seed.");
  }

  const blockMap = await seedBlocks();
  await seedProductionAndAnomalies(blockMap, recorderId);
  await seedDefaultOperationalParam(adminId);
  await seedMasterOpsAndDailyLogs(blockMap, adminId, supervisorId, recorderId);

  console.info(
    `AgroPlan seed complete: ${DEMO_USERS.length} users, ${DEMO_BLOCKS.length} blocks (Simulasi Demo), ${DEMO_PRODUCTIONS.length} production records, 6 harvesters, 3 trucks, 10 weigh tickets, 16 work logs.`,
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
