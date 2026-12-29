"use client";

import Link from "next/link";
import type { Role } from "@prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardDailyOps } from "@/features/dashboard/types";

export function DailyOpsStrip({ dailyOps, userRole }: { dailyOps: DashboardDailyOps; userRole: Role }) {
  const tiles = userRole === "PETUGAS_PENCATAT"
    ? [
        { label: "Menunggu Tara", value: `${dailyOps.waitingTaraCount} tiket`, tone: "text-primary" },
        { label: "Log Kerja Belum Verifikasi", value: `${dailyOps.unverifiedWorkLogCount} log`, tone: "text-foreground" },
        { label: "Restan >24 Jam", value: `${dailyOps.restanOver24hCount} tiket`, tone: "text-destructive" },
        { label: "Antre PKS Rata-rata", value: `${dailyOps.avgMillWaitMinutes} mnt`, tone: "text-foreground" },
      ]
    : [
        { label: "Antrean Verifikasi Tiket", value: `${dailyOps.pendingVerifyTicketCount} tiket`, tone: "text-destructive" },
        { label: "Produktivitas Aktual", value: `${dailyOps.avgHarvesterKgPerHour} kg/jam`, tone: "text-primary" },
        { label: "Restan >24 Jam / Antre PKS", value: `${dailyOps.restanOver24hCount} · ${dailyOps.avgMillWaitMinutes} mnt`, tone: "text-foreground" },
        { label: "Rekonsiliasi Bulan Ini", value: `${dailyOps.reconciledTicketsThisMonth} tiket`, tone: "text-primary" },
      ];

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <CardTitle>Operasional Harian: Timbang, Kerja &amp; Rekonsiliasi</CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">Status langsung siklus panen harian menuju rekonsiliasi bulanan.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {userRole === "PETUGAS_PENCATAT" || userRole === "ADMIN" ? (
            <>
              <Link href="/weighbridge" className="inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90">+ Tiket Timbang</Link>
              <Link href="/work-logs" className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-secondary">+ Jam Kerja</Link>
            </>
          ) : null}
          {userRole !== "PETUGAS_PENCATAT" ? (
            <Link href="/reconciliation" className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-secondary">Buka Rekonsiliasi</Link>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-xl border border-border bg-background/60 p-3 text-center">
            <p className="text-[11px] text-muted-foreground">{tile.label}</p>
            <p className={`mt-1 text-xl font-semibold tabular-nums ${tile.tone}`}>{tile.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
