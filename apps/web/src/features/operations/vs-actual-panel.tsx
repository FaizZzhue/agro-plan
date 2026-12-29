"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ForecastVsActualRow } from "@/features/operations/types";

export function VsActualPanel({ rows, emptyMessage }: { rows: readonly ForecastVsActualRow[]; emptyMessage?: string }) {
  if (rows.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-sm text-muted-foreground">
          {emptyMessage ?? "Belum ada pasangan periode yang memiliki data prediksi sekaligus realisasi aktual."}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Grafik Prediksi vs Realisasi (ton TBS)</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[...rows]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
              <XAxis dataKey="blockCode" tick={{ fontSize: 12 }} />
              <YAxis unit=" t" />
              <Tooltip />
              <Legend />
              <Bar dataKey="predictedTon" name="Prediksi (ton)" fill="#14967f" radius={[6, 6, 0, 0]} />
              <Bar dataKey="actualTon" name="Realisasi (ton)" fill="#64748b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Periode</th><th className="px-4 py-3 text-center font-medium">Prediksi (ton)</th><th className="px-4 py-3 text-center font-medium">Realisasi (ton)</th><th className="px-4 py-3 text-center font-medium">Selisih (ton)</th><th className="px-4 py-3 text-center font-medium">Galat (%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-semibold">{row.blockCode}</td>
                <td className="px-4 py-3 text-center">{row.period}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.predictedTon.toFixed(2)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.actualTon.toFixed(2)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.diffTon >= 0 ? "+" : ""}{row.diffTon.toFixed(2)}</td>
                <td className="px-4 py-3 text-center"><Badge variant={row.errorPct > 15 ? "destructive" : "secondary"}>{row.errorPct.toFixed(2)}%</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
