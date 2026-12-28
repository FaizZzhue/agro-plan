"use client";

import { useCallback, useState } from "react";
import { Coins, Truck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertBanner, FeatureHeader } from "@/components/ui/feature-shell";
import { HarvestersTab } from "@/features/master-ops/harvesters-tab";
import { TariffTab } from "@/features/master-ops/tariff-tab";
import { TrucksTab } from "@/features/master-ops/trucks-tab";
import { DEFAULT_TARIFF_FORM, toTariffForm, type MasterOpsData, type TariffFormState } from "@/features/master-ops/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function MasterOpsManager({ canManage }: { canManage: boolean }) {
  const [tab, setTab] = useState<"harvesters" | "trucks" | "tariff">("harvesters");
  const [tariffOverride, setTariffOverride] = useState<TariffFormState | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetcher = useCallback(() => apiGet<MasterOpsData>("/api/master-ops", "Gagal memuat data master operasional."), []);
  const { data, loading, error, setError, reload } = useApiQuery<MasterOpsData>(fetcher, { harvesters: [], trucks: [], activeTariff: null });
  const tariff = tariffOverride ?? (data.activeTariff ? toTariffForm(data.activeTariff) : DEFAULT_TARIFF_FORM);

  async function submitEntity(entity: "harvester" | "truck" | "tariff", payload: unknown) {
    setError(null); setNotice(null);
    const res = await apiPost("/api/master-ops", { entity, payload }, "Gagal menyimpan data.");
    if (!res.ok) { setError(res.error); return; }
    if (entity === "tariff") setTariffOverride(null);
    setNotice("Data master operasional berhasil disimpan.");
    await reload();
  }

  async function toggleActive(entity: "harvester" | "truck", id: string, nextActive: boolean) {
    setError(null);
    const res = await apiPatch("/api/master-ops", { entity, id, isActive: nextActive }, "Gagal memperbarui status.");
    if (!res.ok) { setError(res.error); return; }
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Master Operasional (Pemanen, Armada & Tarif)" description="Kelola daftar pemanen, armada truk beserta tara standar, dan tarif ilustratif upah/premi serta ambang peringatan selisih timbang." onRefresh={() => void reload()} refreshLabel="Muat ulang master operasional" />
      <AlertBanner error={error} notice={notice} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={tab === "harvesters" ? "default" : "outline"} onClick={() => setTab("harvesters")}><Users className="h-4 w-4" aria-hidden="true" /><span>Pemanen ({data.harvesters.length})</span></Button>
        <Button type="button" size="sm" variant={tab === "trucks" ? "default" : "outline"} onClick={() => setTab("trucks")}><Truck className="h-4 w-4" aria-hidden="true" /><span>Armada Truk ({data.trucks.length})</span></Button>
        {canManage ? <Button type="button" size="sm" variant={tab === "tariff" ? "default" : "outline"} onClick={() => setTab("tariff")}><Coins className="h-4 w-4" aria-hidden="true" /><span>Tarif &amp; Ambang Peringatan</span></Button> : null}
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat master operasional...</p>
      ) : tab === "harvesters" ? (
        <HarvestersTab harvesters={data.harvesters} canManage={canManage} onCreate={(p) => submitEntity("harvester", p)} onToggle={(id, next) => void toggleActive("harvester", id, next)} />
      ) : tab === "trucks" ? (
        <TrucksTab trucks={data.trucks} canManage={canManage} onCreate={(p) => submitEntity("truck", p)} onToggle={(id, next) => void toggleActive("truck", id, next)} />
      ) : (
        <TariffTab tariff={tariff} onChange={setTariffOverride} onSubmit={() => void submitEntity("tariff", { name: tariff.name, dailyBasisKg: Number(tariff.dailyBasisKg), baseDailyWageIdr: Number(tariff.baseDailyWageIdr), excessBonusPerKgIdr: Number(tariff.excessBonusPerKgIdr), looseFruitBonusPerKgIdr: Number(tariff.looseFruitBonusPerKgIdr), varianceAlertPct: Number(tariff.varianceAlertPct), tareDeviationAlertKg: Number(tariff.tareDeviationAlertKg) })} />
      )}
    </section>
  );
}
