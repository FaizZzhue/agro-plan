"use client";

import { useCallback, useMemo, useState } from "react";
import { BarChart3, Calculator, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertBanner, FeatureHeader } from "@/components/ui/feature-shell";
import { CalculatorPanel } from "@/features/operations/calculator-panel";
import { ProductivityPanel } from "@/features/operations/productivity-panel";
import type { Actuals30Day, OperationsData } from "@/features/operations/types";
import { VsActualPanel } from "@/features/operations/vs-actual-panel";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPost } from "@/lib/api-client";
import { calculateOperationalRequirements, DEFAULT_OPERATIONAL_PARAMS, type OperationalFormulaParams } from "@/lib/operations-calculator";

export function OperationsManager({ canEditParams }: { canEditParams: boolean }) {
  const [tab, setTab] = useState<"calculator" | "vs-actual" | "productivity">("calculator");
  const [paramName, setParamName] = useState("Standar Operasional Kebun");
  const [paramsOverride, setParamsOverride] = useState<OperationalFormulaParams | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(async () => {
    const res = await apiGet<OperationsData>("/api/operations", "Gagal memuat data operasional.");
    if (res.ok && res.data.activeParam?.name) setParamName(res.data.activeParam.name);
    return res;
  }, []);

  const { data, loading, error, setError, reload } = useApiQuery<OperationsData | null>(fetcher, null);
  const params = paramsOverride ?? data?.effectiveParams ?? DEFAULT_OPERATIONAL_PARAMS;

  const computedRows = useMemo(
    () => (data?.blockForecasts ?? []).map((item) => ({ ...item, ...calculateOperationalRequirements(item.predictedTbsTon, params) })),
    [data, params],
  );

  async function handleApply30DayActuals() {
    setError(null); setNotice(null);
    const res = await apiGet<Actuals30Day>("/api/operations/actuals", "Gagal mengambil rata-rata aktual 30 hari terakhir.");
    if (!res.ok) { setError(res.error); return; }
    const { avgHarvesterTonPerDay, avgTruckLoadTon, sampleWorkLogs, sampleTickets } = res.data;
    if (avgHarvesterTonPerDay === null && avgTruckLoadTon === null) {
      setError("Belum ada log kerja atau tiket TERVERIFIKASI dalam 30 hari terakhir.");
      return;
    }
    setParamsOverride({ ...params, ...(avgHarvesterTonPerDay ? { harvesterCapacityTonPerDay: avgHarvesterTonPerDay } : {}), ...(avgTruckLoadTon ? { truckCapacityTon: avgTruckLoadTon } : {}) });
    setNotice(`Parameter diisi dari rata-rata aktual 30 hari (${sampleWorkLogs} log pemanen, ${sampleTickets} tiket valid).`);
  }

  async function handleSaveParams(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true); setError(null); setNotice(null);
    const res = await apiPost("/api/operations/params", { name: paramName, ...params }, "Gagal menyimpan parameter operasional.");
    setSaving(false);
    if (!res.ok) { setError(res.error); return; }
    setParamsOverride(null);
    setNotice("Parameter operasional aktif berhasil diperbarui.");
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Perencanaan Operasional & Produktivitas Antarblok" description="Kalkulasi kebutuhan tenaga pemanen & armada, evaluasi prediksi vs realisasi, serta analisis produktivitas antarblok." onRefresh={() => void reload()} refreshLabel="Muat ulang data operasional" />
      <AlertBanner error={error} notice={notice} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={tab === "calculator" ? "default" : "outline"} onClick={() => setTab("calculator")}><Calculator className="h-4 w-4" aria-hidden="true" /><span>Kalkulator Pemanen &amp; Armada</span></Button>
        <Button type="button" size="sm" variant={tab === "vs-actual" ? "default" : "outline"} onClick={() => setTab("vs-actual")}><GitCompare className="h-4 w-4" aria-hidden="true" /><span>Prediksi vs Realisasi</span></Button>
        <Button type="button" size="sm" variant={tab === "productivity" ? "default" : "outline"} onClick={() => setTab("productivity")}><BarChart3 className="h-4 w-4" aria-hidden="true" /><span>Produktivitas Antarblok</span></Button>
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat data perencanaan operasional...</p>
      ) : tab === "calculator" ? (
        <CalculatorPanel paramName={paramName} params={params} computedRows={computedRows} canEditParams={canEditParams} saving={saving} onParamNameChange={setParamName} onParamsChange={setParamsOverride} onApplyActuals={() => void handleApply30DayActuals()} onSave={(e) => void handleSaveParams(e)} />
      ) : tab === "vs-actual" ? (
        <VsActualPanel rows={data?.forecastVsActual ?? []} />
      ) : (
        <ProductivityPanel rows={data?.blockProductivity ?? []} estateAvg={data?.estateAvgYieldPerHa ?? 0} />
      )}
    </section>
  );
}
