"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BarChart3, Calculator, GitCompare, Save } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  calculateOperationalRequirements,
  DEFAULT_OPERATIONAL_PARAMS,
  type OperationalFormulaParams,
} from "@/lib/operations-calculator";

type OperationsData = {
  effectiveParams: OperationalFormulaParams;
  activeParam: { name: string } | null;
  blockForecasts: Array<{
    blockId: string;
    blockCode: string;
    blockName: string;
    afdeling: string;
    targetPeriod: string;
    predictedTbsTon: number;
  }>;
  forecastVsActual: Array<{
    id: string;
    blockCode: string;
    period: string;
    predictedTon: number;
    actualTon: number;
    diffTon: number;
    errorPct: number;
  }>;
  estateAvgYieldPerHa: number;
  blockProductivity: Array<{
    blockCode: string;
    blockName: string;
    afdeling: string;
    palmAgeYears: number;
    ageGroup: string;
    avgYieldPerHa: number;
    monthsRecorded: number;
    belowEstateAverage: boolean;
  }>;
};

type OperationsManagerProps = {
  canEditParams: boolean;
};

export function OperationsManager({ canEditParams }: OperationsManagerProps) {
  const [data, setData] = useState<OperationsData | null>(null);
  const [tab, setTab] = useState<"calculator" | "vs-actual" | "productivity">(
    "calculator",
  );
  const [paramName, setParamName] = useState("Standar Operasional Kebun");
  const [params, setParams] = useState<OperationalFormulaParams>(
    DEFAULT_OPERATIONAL_PARAMS,
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/operations");
      const json = (await res.json()) as {
        success: boolean;
        data?: OperationsData;
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat data operasional.");
        return;
      }
      setData(json.data);
      setParams(json.data.effectiveParams);
      if (json.data.activeParam?.name) {
        setParamName(json.data.activeParam.name);
      }
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const computedRows = useMemo(() => {
    if (!data) return [];
    return data.blockForecasts.map((item) => ({
      ...item,
      ...calculateOperationalRequirements(item.predictedTbsTon, params),
    }));
  }, [data, params]);

  const totals = useMemo(() => {
    return computedRows.reduce(
      (acc, row) => ({
        tbs: Number((acc.tbs + row.predictedTbsTon).toFixed(2)),
        harvesters: acc.harvesters + row.requiredHarvesters,
        trips: acc.trips + row.requiredTripsPerDay,
        trucks: acc.trucks + row.requiredTrucks,
      }),
      { tbs: 0, harvesters: 0, trips: 0, trucks: 0 },
    );
  }, [computedRows]);

  async function handleSaveParams(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/operations/params", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: paramName,
          ...params,
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal menyimpan parameter operasional.");
        return;
      }
      setNotice("Parameter operasional aktif berhasil diperbarui.");
      await loadOverview();
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Perencanaan Operasional & Produktivitas Antarblok
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kalkulasi kebutuhan tenaga pemanen & armada, evaluasi prediksi vs
          realisasi, serta analisis produktivitas antarblok.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="rounded-md border border-primary/30 bg-secondary px-4 py-3 text-sm text-foreground">
          {notice}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={tab === "calculator" ? "default" : "outline"}
          onClick={() => setTab("calculator")}
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          <span>Kalkulator Pemanen & Armada</span>
        </Button>
        <Button
          type="button"
          size="sm"
          variant={tab === "vs-actual" ? "default" : "outline"}
          onClick={() => setTab("vs-actual")}
        >
          <GitCompare className="h-4 w-4" aria-hidden="true" />
          <span>Prediksi vs Realisasi</span>
        </Button>
        <Button
          type="button"
          size="sm"
          variant={tab === "productivity" ? "default" : "outline"}
          onClick={() => setTab("productivity")}
        >
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          <span>Produktivitas Antarblok</span>
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">
          Memuat data perencanaan operasional...
        </p>
      ) : tab === "calculator" ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Parameter Operasional (Simulasi Instan)
              </CardTitle>
              <CardDescription>
                Ubah angka di bawah untuk melihat estimasi HK pemanen dan armada
                truk secara langsung.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSaveParams}
                className="grid gap-4 md:grid-cols-3"
              >
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Nama Profil
                  </label>
                  <Input
                    value={paramName}
                    onChange={(e) => setParamName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Kapasitas Pemanen (ton/HK/hari)
                  </label>
                  <Input
                    type="number"
                    step="0.1"
                    min="0.2"
                    value={params.harvesterCapacityTonPerDay}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        harvesterCapacityTonPerDay: Number(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Hari Kerja Efektif / Bulan
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="31"
                    value={params.workingDaysPerMonth}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        workingDaysPerMonth: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Kapasitas Truk (ton/rit)
                  </label>
                  <Input
                    type="number"
                    step="0.5"
                    min="1"
                    value={params.truckCapacityTon}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        truckCapacityTon: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Ritase / Truk / Hari
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="15"
                    value={params.tripsPerTruckPerDay}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        tripsPerTruckPerDay: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Buffer Cadangan (%)
                  </label>
                  <Input
                    type="number"
                    step="1"
                    min="0"
                    max="50"
                    value={params.bufferPercent}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        bufferPercent: Number(e.target.value) || 0,
                      })
                    }
                  />
                </div>

                {canEditParams ? (
                  <div className="md:col-span-3 flex justify-end">
                    <Button type="submit" disabled={saving}>
                      <Save className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {saving
                          ? "Menyimpan..."
                          : "Simpan sebagai Parameter Aktif"}
                      </span>
                    </Button>
                  </div>
                ) : null}
              </form>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Prediksi TBS</CardDescription>
                <CardTitle className="text-2xl">{totals.tbs} ton</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Kebutuhan Pemanen</CardDescription>
                <CardTitle className="text-2xl">
                  {totals.harvesters} orang
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Ritase Harian</CardDescription>
                <CardTitle className="text-2xl">
                  {totals.trips} rit/hr
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Armada Truk</CardDescription>
                <CardTitle className="text-2xl">{totals.trucks} unit</CardTitle>
              </CardHeader>
            </Card>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Blok</th>
                  <th className="px-4 py-3 font-medium">Periode</th>
                  <th className="px-4 py-3 font-medium">Prediksi TBS</th>
                  <th className="px-4 py-3 font-medium">Target Harian</th>
                  <th className="px-4 py-3 font-medium">Pemanen (HK)</th>
                  <th className="px-4 py-3 font-medium">Ritase / Hari</th>
                  <th className="px-4 py-3 font-medium">Armada Truk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {computedRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-6 text-center text-muted-foreground"
                    >
                      Belum ada prediksi tersimpan. Jalankan prediksi di menu
                      Prediksi & SHAP terlebih dahulu.
                    </td>
                  </tr>
                ) : (
                  computedRows.map((row) => (
                    <tr key={row.blockId}>
                      <td className="px-4 py-3 font-medium">{row.blockCode}</td>
                      <td className="px-4 py-3">{row.targetPeriod}</td>
                      <td className="px-4 py-3">
                        {row.predictedTbsTon.toFixed(2)} ton
                      </td>
                      <td className="px-4 py-3">
                        {row.dailyTbsTon.toFixed(2)} ton/hr
                      </td>
                      <td className="px-4 py-3 font-medium">
                        {row.requiredHarvesters} orang
                      </td>
                      <td className="px-4 py-3">{row.requiredTripsPerDay}</td>
                      <td className="px-4 py-3 font-medium">
                        {row.requiredTrucks} unit
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === "vs-actual" ? (
        <div className="space-y-6">
          {!data || data.forecastVsActual.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-sm text-muted-foreground">
                Belum ada pasangan periode yang memiliki data prediksi sekaligus
                realisasi aktual.
              </CardContent>
            </Card>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Grafik Prediksi vs Realisasi (ton TBS)
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.forecastVsActual}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="blockCode" />
                      <YAxis unit=" t" />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="predictedTon"
                        name="Prediksi"
                        fill="#1b5e3a"
                      />
                      <Bar
                        dataKey="actualTon"
                        name="Realisasi"
                        fill="#64748b"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="overflow-x-auto rounded-lg border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Blok</th>
                      <th className="px-4 py-3 font-medium">Periode</th>
                      <th className="px-4 py-3 font-medium">Prediksi (ton)</th>
                      <th className="px-4 py-3 font-medium">Realisasi (ton)</th>
                      <th className="px-4 py-3 font-medium">Selisih (ton)</th>
                      <th className="px-4 py-3 font-medium">Galat (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {data.forecastVsActual.map((row) => (
                      <tr key={row.id}>
                        <td className="px-4 py-3 font-medium">
                          {row.blockCode}
                        </td>
                        <td className="px-4 py-3">{row.period}</td>
                        <td className="px-4 py-3">
                          {row.predictedTon.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          {row.actualTon.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          {row.diffTon >= 0 ? "+" : ""}
                          {row.diffTon.toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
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
        </div>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Produktivitas Antarblok (Rata-rata Kebun:{" "}
                {data?.estateAvgYieldPerHa.toFixed(2) ?? "0.00"} ton/ha)
              </CardTitle>
              <CardDescription>
                Blok berwarna oranye berada di bawah rata-rata produktivitas
                kebun dan perlu ditelaah pengelola.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-72">
              {!data || data.blockProductivity.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Belum ada catatan produksi untuk dihitung produktivitasnya.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.blockProductivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="blockCode" />
                    <YAxis unit=" t/ha" />
                    <Tooltip />
                    <ReferenceLine
                      y={data.estateAvgYieldPerHa}
                      stroke="#142118"
                      strokeDasharray="4 4"
                    />
                    <Bar dataKey="avgYieldPerHa" name="Rata-rata ton/ha">
                      {data.blockProductivity.map((entry) => (
                        <Cell
                          key={entry.blockCode}
                          fill={
                            entry.belowEstateAverage ? "#c2410c" : "#1b5e3a"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Blok</th>
                  <th className="px-4 py-3 font-medium">Afdeling</th>
                  <th className="px-4 py-3 font-medium">Kelompok Umur</th>
                  <th className="px-4 py-3 font-medium">Rata-rata ton/ha</th>
                  <th className="px-4 py-3 font-medium">Status Kinerja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(data?.blockProductivity ?? []).map((row) => (
                  <tr key={row.blockCode}>
                    <td className="px-4 py-3 font-medium">{row.blockCode}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.afdeling}
                    </td>
                    <td className="px-4 py-3">
                      {row.ageGroup} ({row.palmAgeYears} thn)
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {row.avgYieldPerHa.toFixed(2)} ton/ha
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          row.belowEstateAverage ? "destructive" : "secondary"
                        }
                      >
                        {row.belowEstateAverage
                          ? "Di Bawah Rata-rata Kebun"
                          : "Di Atas / Sesuai Rata-rata"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
