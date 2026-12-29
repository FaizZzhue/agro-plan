"use client";

import { useCallback, useMemo, useState } from "react";
import { AlertBanner, FeatureHeader } from "@/components/ui/feature-shell";
import { ProductivityPanel } from "@/features/operations/productivity-panel";
import type { OperationsData } from "@/features/operations/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet } from "@/lib/api-client";

export function ProductivityView() {
  const [afdelingFilter, setAfdelingFilter] = useState("ALL");
  const fetcher = useCallback(() => apiGet<OperationsData>("/api/operations", "Gagal memuat analisis produktivitas."), []);
  const { data, loading, error, reload } = useApiQuery<OperationsData | null>(fetcher, null);

  const rows = useMemo(() => data?.blockProductivity ?? [], [data]);
  const estateAvg = data?.estateAvgYieldPerHa ?? 0;
  const afdelings = useMemo(() => Array.from(new Set(rows.map((r) => r.afdeling))).sort(), [rows]);
  const filtered = useMemo(() => (afdelingFilter === "ALL" ? rows : rows.filter((r) => r.afdeling === afdelingFilter)), [rows, afdelingFilter]);

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Analisis Produktivitas Antarblok"
        description={`Perbandingan rata-rata ton/ha antarblok dan kelompok umur tanaman dibandingkan rata-rata kebun (${estateAvg.toFixed(2)} ton/ha).`}
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang produktivitas"
        actions={
          <select value={afdelingFilter} onChange={(e) => setAfdelingFilter(e.target.value)} aria-label="Filter afdeling" className="h-9 rounded-xl border border-input bg-card px-3 text-xs text-foreground">
            <option value="ALL">Semua Afdeling</option>
            {afdelings.map((afd) => <option key={afd} value={afd}>{afd}</option>)}
          </select>
        }
      />
      <AlertBanner error={error} />
      <ProductivityPanel rows={filtered} estateAvg={estateAvg} loading={loading} showMonths />
    </section>
  );
}
