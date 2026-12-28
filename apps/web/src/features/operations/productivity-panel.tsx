"use client";

import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TableStateRow } from "@/components/ui/feature-shell";
import type { ProductivityRow } from "@/features/operations/types";

type ProductivityPanelProps = { rows: readonly ProductivityRow[]; estateAvg: number; loading?: boolean; showMonths?: boolean };

export function ProductivityPanel({ rows, estateAvg, loading = false, showMonths = false }: ProductivityPanelProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Produktivitas Antarblok (Rata-rata Kebun: {estateAvg.toFixed(2)} ton/ha)</CardTitle>
          <CardDescription>Garis putus-putus menandai rata-rata kebun. Warna oranye menandai blok di bawah rata-rata yang perlu ditelaah.</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          {loading ? (
            <p className="pt-8 text-center text-sm text-muted-foreground">Memuat grafik produktivitas...</p>
          ) : rows.length === 0 ? (
            <p className="pt-8 text-center text-sm text-muted-foreground">Belum ada catatan produksi untuk dihitung produktivitasnya.</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...rows]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                <XAxis dataKey="blockCode" tick={{ fontSize: 12 }} />
                <YAxis unit=" t/ha" />
                <Tooltip />
                <ReferenceLine y={estateAvg} stroke="#12231e" strokeDasharray="4 4" />
                <Bar dataKey="avgYieldPerHa" name="Rata-rata ton/ha" radius={[6, 6, 0, 0]}>
                  {rows.map((entry) => <Cell key={entry.blockCode} fill={entry.belowEstateAverage ? "#ea580c" : "#14967f"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Afdeling</th><th className="px-4 py-3 text-center font-medium">Kelompok Umur</th>
              {showMonths ? <th className="px-4 py-3 text-center font-medium">Bulan Tercatat</th> : null}
              <th className="px-4 py-3 text-center font-medium">Rata-rata (t/ha)</th><th className="px-4 py-3 text-center font-medium">Status Kinerja</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 ? (
              <TableStateRow colSpan={showMonths ? 6 : 5} message="Tidak ada data blok untuk filter ini." />
            ) : rows.map((row) => (
              <tr key={row.blockCode} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-semibold">{row.blockCode}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{row.afdeling}</td>
                <td className="px-4 py-3 text-center">{row.ageGroup} ({row.palmAgeYears} thn)</td>
                {showMonths ? <td className="px-4 py-3 text-center tabular-nums">{row.monthsRecorded}</td> : null}
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.avgYieldPerHa.toFixed(2)}</td>
                <td className="px-4 py-3 text-center"><Badge variant={row.belowEstateAverage ? "destructive" : "secondary"}>{row.belowEstateAverage ? "Di Bawah Rata-rata" : "Optimal"}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
