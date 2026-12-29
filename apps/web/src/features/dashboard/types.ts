import type { Role } from "@prisma/client";
import type { EstateWeather, MapBlockFeature } from "@/server/services/map.service";

export type DashboardDailyOps = {
  waitingTaraCount: number;
  pendingVerifyTicketCount: number;
  restanOver24hCount: number;
  unverifiedWorkLogCount: number;
  reconciledTicketsThisMonth: number;
  avgMillWaitMinutes: number;
  avgHarvesterKgPerHour: number;
};

export type DashboardKpis = {
  activeBlockCount: number;
  totalAreaHa: number;
  estateAvgYieldPerHa: number;
  dataHealthPct: number;
  latestActualPeriod: string | null;
  latestMonthActualTon: number;
  nextForecastPeriod: string | null;
  nextMonthForecastTon: number;
  totalRequiredHarvesters: number;
  totalRequiredTrucks: number;
  openAnomalyCount: number;
  optimalBlockCount: number;
  belowAvgBlockCount: number;
  anomalyBlockCount: number;
  activeModel: { versionTag: string; algorithm: string; r2: number; rmse: number; isDemoBaseline: boolean } | null;
};

export type DashboardData = {
  dailyOps?: DashboardDailyOps;
  kpis: DashboardKpis;
  mlEngineStatus: "HEALTHY" | "COLD_START" | "UNAVAILABLE";
  roleUserCounts?: Record<string, number>;
  weather: EstateWeather;
  estateCenter: [number, number];
  mapBlocks: MapBlockFeature[];
  trendSeries: Array<{ period: string; actualTon: number | null; actualYieldPerHa: number | null; forecastTon: number | null }>;
  recentOpenAnomalies: Array<{ id: string; severity: "LOW" | "MEDIUM" | "HIGH"; reasonSummary: string; productionRecord: { year: number; month: number; block: { code: string; name: string } } }>;
};

export type DashboardOverviewProps = { userName: string; userRole: Role; roleLabel: string; forbiddenNotice: boolean };

export const ROLE_WORKSPACES: readonly { role: Role; title: string; focus: string; modules: readonly string[]; primaryHref: string }[] = [
  { role: "ADMIN", title: "Admin & Pengelola Kebun", focus: "Kontrol penuh sistem: manajemen pengguna, master blok, pelatihan & aktivasi model ML, analitik eksekutif, dan log audit.", modules: ["Ringkasan", "Peta Satelit", "Master Blok", "Produksi & CSV", "Deteksi Anomali", "Prediksi & SHAP", "Model ML", "Pemanen & Armada", "Pengguna & Audit"], primaryHref: "/users" },
  { role: "SUPERVISOR", title: "Supervisor Lapangan", focus: "Validasi anomali pencatatan, pantauan peta blok, prediksi panen, produktivitas, dan kesiapan armada.", modules: ["Ringkasan", "Peta Satelit", "Deteksi Anomali", "Prediksi & SHAP", "Produktivitas & Akurasi", "Pemanen & Armada"], primaryHref: "/anomalies" },
  { role: "PETUGAS_PENCATAT", title: "Petugas Pencatat", focus: "Input produksi TBS bulanan manual, unggah CSV fleksibel, lihat kode blok, dan cek status validasi.", modules: ["Ringkasan", "Master Blok (Lihat)", "Produksi & CSV", "Deteksi Anomali (Status)", "Pengaturan"], primaryHref: "/production" },
];
