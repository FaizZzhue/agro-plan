"use client";

import { Download, Save, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TableStateRow } from "@/components/ui/feature-shell";
import { Input } from "@/components/ui/input";
import { exportPlanCsv, type ComputedPlanRow } from "@/features/operations/types";
import type { OperationalFormulaParams } from "@/lib/operations-calculator";

type CalculatorPanelProps = {
  paramName: string;
  params: OperationalFormulaParams;
  computedRows: readonly ComputedPlanRow[];
  canEditParams: boolean;
  saving: boolean;
  onParamNameChange: (v: string) => void;
  onParamsChange: (next: OperationalFormulaParams) => void;
  onApplyActuals: () => void;
  onSave: (e: React.FormEvent) => void;
};

export function CalculatorPanel({ paramName, params, computedRows, canEditParams, saving, onParamNameChange, onParamsChange, onApplyActuals, onSave }: CalculatorPanelProps) {
  const totals = computedRows.reduce(
    (acc, r) => ({ tbs: Number((acc.tbs + r.predictedTbsTon).toFixed(2)), harvesters: acc.harvesters + r.requiredHarvesters, trips: acc.trips + r.requiredTripsPerDay, trucks: acc.trucks + r.requiredTrucks }),
    { tbs: 0, harvesters: 0, trips: 0, trucks: 0 },
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Parameter Operasional (Simulasi Instan)</CardTitle><CardDescription>Ubah angka di bawah untuk melihat estimasi HK pemanen dan armada truk secara langsung.</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={onSave} className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Nama Profil</label><Input value={paramName} onChange={(e) => onParamNameChange(e.target.value)} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Kapasitas Pemanen (ton/HK/hari)</label><Input type="number" step="0.1" min="0.2" value={params.harvesterCapacityTonPerDay} onChange={(e) => onParamsChange({ ...params, harvesterCapacityTonPerDay: Number(e.target.value) || 0 })} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Hari Kerja Efektif / Bulan</label><Input type="number" min="1" max="31" value={params.workingDaysPerMonth} onChange={(e) => onParamsChange({ ...params, workingDaysPerMonth: Number(e.target.value) || 1 })} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Kapasitas Truk (ton/rit)</label><Input type="number" step="0.5" min="1" value={params.truckCapacityTon} onChange={(e) => onParamsChange({ ...params, truckCapacityTon: Number(e.target.value) || 1 })} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Ritase / Truk / Hari</label><Input type="number" min="1" max="15" value={params.tripsPerTruckPerDay} onChange={(e) => onParamsChange({ ...params, tripsPerTruckPerDay: Number(e.target.value) || 1 })} /></div>
            <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Buffer Cadangan (%)</label><Input type="number" step="1" min="0" max="50" value={params.bufferPercent} onChange={(e) => onParamsChange({ ...params, bufferPercent: Number(e.target.value) || 0 })} /></div>
            <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-3">
              <Button type="button" variant="outline" onClick={onApplyActuals}><Sparkles className="h-4 w-4" aria-hidden="true" /><span>Gunakan rata-rata aktual dari log 30 hari terakhir</span></Button>
              {canEditParams ? <Button type="submit" disabled={saving}><Save className="h-4 w-4" aria-hidden="true" /><span>{saving ? "Menyimpan..." : "Simpan sebagai Parameter Aktif"}</span></Button> : null}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-4">
        {[{ label: "Total Prediksi TBS", val: `${totals.tbs} ton` }, { label: "Total Kebutuhan Pemanen", val: `${totals.harvesters} orang` }, { label: "Total Ritase Harian", val: `${totals.trips} rit/hr` }, { label: "Total Armada Truk", val: `${totals.trucks} unit` }].map((kpi) => (
          <Card key={kpi.label}><CardHeader className="pb-2"><CardDescription>{kpi.label}</CardDescription><CardTitle className="text-2xl tabular-nums">{kpi.val}</CardTitle></CardHeader></Card>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Alokasi Pemanen &amp; Armada per Blok</p>
        <Button type="button" size="sm" variant="outline" disabled={computedRows.length === 0} onClick={() => exportPlanCsv(computedRows)}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" /><span>Ekspor CSV Rencana</span>
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-4 py-3 text-center font-medium">Blok</th><th className="px-4 py-3 text-center font-medium">Periode</th><th className="px-4 py-3 text-center font-medium">Prediksi TBS</th><th className="px-4 py-3 text-center font-medium">Target Harian</th><th className="px-4 py-3 text-center font-medium">Pemanen (HK)</th><th className="px-4 py-3 text-center font-medium">Ritase / Hari</th><th className="px-4 py-3 text-center font-medium">Armada Truk</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {computedRows.length === 0 ? <TableStateRow colSpan={7} message="Belum ada prediksi tersimpan. Jalankan prediksi di menu Prediksi & SHAP terlebih dahulu." /> : computedRows.map((row) => (
              <tr key={row.blockId} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.blockCode}</td>
                <td className="px-4 py-3 text-center">{row.targetPeriod}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.predictedTbsTon.toFixed(2)} ton</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.dailyTbsTon.toFixed(2)} ton/hr</td>
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.requiredHarvesters} orang</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.requiredTripsPerDay}</td>
                <td className="px-4 py-3 text-center font-medium tabular-nums">{row.requiredTrucks} unit</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
