"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ForecastVsActualRow = {
  id: string;
  blockCode: string;
  period: string;
  predictedTon: number;
  actualTon: number;
  diffTon: number;
  errorPct: number;
};

export function AccuracyView() {
  const [rows, setRows] = useState<ForecastVsActualRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/operations");
      const json = (await res.json()) as {
        success: boolean;
        data?: { forecastVsActual: ForecastVsActualRow[] };
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat data evaluasi prediksi.");
        return;
      }
      setRows(json.data.forecastVsActual);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Evaluasi Prediksi vs Realisasi
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Perbandingan langsung tonase prediksi TBS terhadap realisasi panen
            aktual pada periode yang sama.
          </p>
        </div>
        <IconActionButton
          label="Muat ulang evaluasi"
          onClick={() => void loadData()}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </IconActionButton>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat data evaluasi...</p>
      ) : rows.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Belum ada pasangan periode yang memiliki hasil prediksi sekaligus
            realisasi aktual. Jalankan prediksi untuk periode yang sudah
            tercatat atau masukkan realisasi panen bulan berjalan.
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Grafik Perbandingan Prediksi vs Realisasi</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                  <XAxis dataKey="blockCode" tick={{ fontSize: 12 }} />
                  <YAxis unit=" t" />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="predictedTon"
                    name="Prediksi (ton)"
                    fill="#14967f"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="actualTon"
                    name="Realisasi (ton)"
                    fill="#64748b"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-center text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-center font-medium">Blok</th>
                  <th className="px-4 py-3 text-center font-medium">Periode</th>
                  <th className="px-4 py-3 text-center font-medium">Prediksi (ton)</th>
                  <th className="px-4 py-3 text-center font-medium">Realisasi (ton)</th>
                  <th className="px-4 py-3 text-center font-medium">Selisih (ton)</th>
                  <th className="px-4 py-3 text-center font-medium">Galat (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-center font-semibold">
                      {row.blockCode}
                    </td>
                    <td className="px-4 py-3 text-center">{row.period}</td>
                    <td className="px-4 py-3 text-center tabular-nums">
                      {row.predictedTon.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center tabular-nums">
                      {row.actualTon.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center tabular-nums">
                      {row.diffTon >= 0 ? "+" : ""}
                      {row.diffTon.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge
                        variant={
                          row.errorPct > 15 ? "destructive" : "secondary"
                        }
                      >
                        {row.errorPct.toFixed(2)}%
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
