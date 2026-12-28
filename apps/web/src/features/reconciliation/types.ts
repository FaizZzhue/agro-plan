export type ReconciliationData = {
  period: string;
  year: number;
  month: number;
  blockSummaries: Array<{
    blockId: string;
    blockCode: string;
    blockName: string;
    ticketCount: number;
    alreadyReconciled: boolean;
    tbsTon: number;
    totalBunches: number;
    avgBjrKg: number | null;
    totalHk: number;
    avgActiveHarvesters: number;
    existingProductionTon: number | null;
  }>;
  restanOver24h: Array<{
    id: string;
    ticketNumber: string;
    ticketDate: string;
    restanKg: number;
    block: { code: string; name: string };
    truck: { plateNumber: string };
  }>;
  millQueue: {
    avgWaitMinutes: number;
    recentTrips: Array<{
      id: string;
      ticketNumber: string;
      millWaitMinutes: number | null;
      block: { code: string };
      truck: { plateNumber: string; driverName: string };
    }>;
  };
};
