"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { IconActionButton } from "@/components/ui/icon-action-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ProductivityRow = {
  blockCode: string;
  blockName: string;
  afdeling: string;
  palmAgeYears: number;
  ageGroup: string;
  avgYieldPerHa: number;
  monthsRecorded: number;
  belowEstateAverage: boolean;
};

export function ProductivityView() {
  const [rows, setRows] = useState<ProductivityRow[]>([]);
  const [estateAvg, setEstateAvg] = useState(0);
  const [afdelingFilter, setAfdelingFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/operations");
      const json = (await res.json()) as {
        success: boolean;
        data?: {
          estateAvgYieldPerHa: number;
          blockProductivity: ProductivityRow[];
        };
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat analisis produktivitas.");
        return;
      }
      setEstateAvg(json.data.estateAvgYieldPerHa);
      setRows(json.data.blockProductivity);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const afdelings = useMemo(
    () => Array.from(new Set(rows.map((r) => r.afdeling))).sort(),
    [rows],
  );

  const filtered = useMemo(
    () =>
      afdelingFilter === "ALL"
        ? rows
        : rows.filter((r) => r.afdeling === afdelingFilter),
    [rows, afdelingFilter],
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Analisis Produktivitas Antarblok
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Perbandingan rata-rata ton/ha antarblok dan kelompok umur tanaman
            dibandingkan rata-rata kebun ({estateAvg.toFixed(2)} ton/ha).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={afdelingFilter}
            onChange={(e) => setAfdelingFilter(e.target.value)}
            className="h-9 rounded-xl border border-input bg-card px-3 text-xs text-foreground"
          >
            <option value="ALL">Semua Afdeling</option>
            {afdelings.map((afd) => (
              <option key={afd} value={afd}>
                {afd}
              </option>
            ))}
          </select>
          <IconActionButton
            label="Muat ulang produktivitas"
            onClick={() => void loadData()}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </IconActionButton>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Grafik Produktivitas Blok (ton/ha)</CardTitle>
          <CardDescription>
            Garis putus-putus menandai rata-rata kebun ({estateAvg.toFixed(2)}{" "}
            ton/ha). Warna oranye menandai blok di bawah rata-rata.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          {loading ? (
            <p className="pt-8 text-center text-sm text-muted-foreground">
              Memuat grafik produktivitas...
            </p>
          ) : filtered.length === 0 ? (
            <p className="pt-8 text-center text-sm text-muted-foreground">
              Belum ada catatan produksi untuk dianalisis.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ece9" />
                <XAxis dataKey="blockCode" tick={{ fontSize: 12 }} />
                <YAxis unit=" t/ha" />
                <Tooltip />
                <ReferenceLine
                  y={estateAvg}
                  stroke="#12231e"
                  strokeDasharray="4 4"
                />
                <Bar
                  dataKey="avgYieldPerHa"
                  name="Rata-rata ton/ha"
                  radius={[6, 6, 0, 0]}
                >
                  {filtered.map((entry) => (
                    <Cell
                      key={entry.blockCode}
                      fill={entry.belowEstateAverage ? "#ea580c" : "#14967f"}
                    />
                  ))}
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
              <th className="px-4 py-3 text-center font-medium">Blok</th>
              <th className="px-4 py-3 text-center font-medium">Afdeling</th>
              <th className="px-4 py-3 text-center font-medium">Kelompok Umur</th>
              <th className="px-4 py-3 text-center font-medium">Bulan Tercatat</th>
              <th className="px-4 py-3 text-center font-medium">Rata-rata (t/ha)</th>
              <th className="px-4 py-3 text-center font-medium">Status Kinerja</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Tidak ada data blok untuk filter ini.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.blockCode} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center font-semibold">
                    {row.blockCode}
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground">
                    {row.afdeling}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.ageGroup} ({row.palmAgeYears} thn)
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.monthsRecorded}
                  </td>
                  <td className="px-4 py-3 text-center font-medium tabular-nums">
                    {row.avgYieldPerHa.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant={
                        row.belowEstateAverage ? "destructive" : "secondary"
                      }
                    >
                      {row.belowEstateAverage
                        ? "Di Bawah Rata-rata"
                        : "Optimal"}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
