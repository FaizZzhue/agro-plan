"use client";

import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { TariffFormState } from "@/features/master-ops/types";

type TariffTabProps = { tariff: TariffFormState; onChange: (next: TariffFormState) => void; onSubmit: () => void };

export function TariffTab({ tariff, onChange, onSubmit }: TariffTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Konfigurasi Tarif Ilustratif &amp; Ambang Peringatan</CardTitle>
        <CardDescription>Digunakan untuk kalkulasi server-side upah/premi ilustratif dan deteksi otomatis tiket timbang PERLU_VERIFIKASI.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="grid gap-4 md:grid-cols-3">
          <div className="space-y-1 md:col-span-3"><label className="text-xs text-muted-foreground">Nama Profil Tarif</label><Input value={tariff.name} onChange={(e) => onChange({ ...tariff, name: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Basis Harian (kg/HK)</label><Input type="number" value={tariff.dailyBasisKg} onChange={(e) => onChange({ ...tariff, dailyBasisKg: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Upah Pokok Harian (Rp)</label><Input type="number" value={tariff.baseDailyWageIdr} onChange={(e) => onChange({ ...tariff, baseDailyWageIdr: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Premi Lebih Basis (Rp/kg)</label><Input type="number" value={tariff.excessBonusPerKgIdr} onChange={(e) => onChange({ ...tariff, excessBonusPerKgIdr: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Premi Brondolan (Rp/kg)</label><Input type="number" value={tariff.looseFruitBonusPerKgIdr} onChange={(e) => onChange({ ...tariff, looseFruitBonusPerKgIdr: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Ambang Selisih TPH (%)</label><Input type="number" step="0.5" value={tariff.varianceAlertPct} onChange={(e) => onChange({ ...tariff, varianceAlertPct: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs text-muted-foreground">Ambang Deviasi Tara (kg)</label><Input type="number" value={tariff.tareDeviationAlertKg} onChange={(e) => onChange({ ...tariff, tareDeviationAlertKg: e.target.value })} /></div>
          <div className="flex justify-end md:col-span-3"><Button type="submit"><Save className="h-4 w-4" aria-hidden="true" /><span>Simpan Tarif Aktif</span></Button></div>
        </form>
      </CardContent>
    </Card>
  );
}
