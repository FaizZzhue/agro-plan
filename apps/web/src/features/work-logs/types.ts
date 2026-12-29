export type AttendanceStatus = "HADIR" | "IZIN" | "SAKIT" | "ALPA";

export type WorkLogRow = {
  id: string;
  workDate: string;
  attendance: AttendanceStatus;
  effectiveHours: number;
  harvestedKg: number;
  looseFruitKg: number;
  excessBasisKg: number;
  estimatedWageIdr: number;
  isVerified: boolean;
  block: { code: string };
  harvester: { employeeCode: string; name: string };
};

export type BatchRow = {
  harvesterId: string;
  attendance: AttendanceStatus;
  startTime: string;
  endTime: string;
  breakMinutes: string;
  harvestedKg: string;
  looseFruitKg: string;
};

export type HarvesterOption = { id: string; employeeCode: string; name: string };
export type BlockCodeOption = { id: string; code: string };
export type WorkLogsBundle = { logs: WorkLogRow[]; blocks: BlockCodeOption[]; harvesters: HarvesterOption[] };

export const createBatchRow = (harvesterId: string, harvestedKg = "1350", looseFruitKg = "25"): BatchRow => ({
  harvesterId, attendance: "HADIR", startTime: "07:00", endTime: "15:00", breakMinutes: "60", harvestedKg, looseFruitKg,
});
