export type WeighTicketRow = {
  id: string;
  ticketNumber: string;
  spbNumber: string | null;
  ticketDate: string;
  brutoKg: number;
  taraKg: number | null;
  refaksiPct: number;
  nettoKg: number | null;
  bunchCount: number;
  bjrKg: number | null;
  tphEstimateKg: number | null;
  variancePct: number | null;
  restanKg: number;
  status: "MENUNGGU_TARA" | "PERLU_VERIFIKASI" | "TERVERIFIKASI" | "DITOLAK";
  verificationNote: string | null;
  block: { code: string; name: string };
  truck: { plateNumber: string; driverName: string; standardTareKg: number };
};

export type OptionItem = { id: string; label: string };

export type Stage1FormState = {
  ticketNumber: string;
  spbNumber: string;
  blockId: string;
  truckId: string;
  brutoKg: string;
  bunchCount: string;
  tphEstimateKg: string;
  restanKg: string;
};

export const generateTicketNumber = () => `WB-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`;

export const createDefaultStage1 = (): Stage1FormState => ({
  ticketNumber: generateTicketNumber(), spbNumber: "", blockId: "", truckId: "", brutoKg: "11000", bunchCount: "460", tphEstimateKg: "7500", restanKg: "0",
});
