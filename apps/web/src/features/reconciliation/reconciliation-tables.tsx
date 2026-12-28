"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TableStateRow } from "@/components/ui/feature-shell";
import type { ReconciliationData } from "@/features/reconciliation/types";

export function ReconciliationTables({ data, loading }: { data: ReconciliationData | null; loading: boolean }) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Pratinjau Agregasi Tiket TERVERIFIKASI → ProductionRecord</CardTitle>
          <CardDescription>Agregasi dihitung dari SUM(nettoKg)/1000, rata-rata BJR, dan total HK pemanen periode {data?.period}.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-center text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs text-muted-foreground">
                <tr><th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Tiket Valid</th><th className="px-4 py-3 text-center font-medium">Total TBS (ton)</th><th className="px-4 py-3 text-center font-medium">Rata-rata BJR</th><th className="px-4 py-3 text-center font-medium">Total HK</th><th className="px-4 py-3 text-center font-medium">Tercatat Sebelumnya</th><th className="px-4 py-3 text-center font-medium">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? <TableStateRow colSpan={7} message="Memuat pratinjau..." /> : (data?.blockSummaries.length ?? 0) === 0 ? <TableStateRow colSpan={7} message="Belum ada tiket TERVERIFIKASI pada periode ini." /> : data!.blockSummaries.map((row) => (
                  <tr key={row.blockId} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-center font-semibold">{row.blockCode}</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.ticketCount}</td>
                    <td className="px-4 py-3 text-center font-semibold tabular-nums">{row.tbsTon.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.avgBjrKg ? `${row.avgBjrKg.toFixed(2)} kg` : "-"}</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.totalHk} HK</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.existingProductionTon !== null ? `${row.existingProductionTon.toFixed(2)} t` : "Baru"}</td>
                    <td className="px-4 py-3 text-center"><Badge variant={row.alreadyReconciled ? "secondary" : "outline"}>{row.alreadyReconciled ? "Terekonsiliasi" : "Siap Commit"}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Daftar Restan TBS &gt;24 Jam</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-center text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs text-muted-foreground">
                <tr><th className="px-4 py-3 text-center font-medium">Tiket</th><th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Truk</th><th className="px-4 py-3 text-center font-medium">Tanggal</th><th className="px-4 py-3 text-center font-medium">Restan (kg)</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(data?.restanOver24h.length ?? 0) === 0 ? <TableStateRow colSpan={5} message="Tidak ada restan TBS >24 jam." /> : data!.restanOver24h.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-center font-medium">{row.ticketNumber}</td>
                    <td className="px-4 py-3 text-center">{row.block.code}</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">{row.truck.plateNumber}</td>
                    <td className="px-4 py-3 text-center text-xs tabular-nums">{row.ticketDate.slice(0, 10)}</td>
                    <td className="px-4 py-3 text-center font-semibold text-destructive tabular-nums">{row.restanKg.toFixed(0)} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
