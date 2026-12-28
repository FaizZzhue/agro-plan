"use client";

import { useCallback } from "react";
import { AlertBanner, FeatureHeader } from "@/components/ui/feature-shell";
import type { OperationsData } from "@/features/operations/types";
import { VsActualPanel } from "@/features/operations/vs-actual-panel";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet } from "@/lib/api-client";

export function AccuracyView() {
  const fetcher = useCallback(() => apiGet<OperationsData>("/api/operations", "Gagal memuat data evaluasi prediksi."), []);
  const { data, loading, error, reload } = useApiQuery<OperationsData | null>(fetcher, null);

  return (
    <section className="space-y-6">
      <FeatureHeader title="Evaluasi Prediksi vs Realisasi" description="Perbandingan langsung tonase prediksi TBS terhadap realisasi panen aktual pada periode yang sama." onRefresh={() => void reload()} refreshLabel="Muat ulang evaluasi" />
      <AlertBanner error={error} />
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat data evaluasi...</p>
      ) : (
        <VsActualPanel rows={data?.forecastVsActual ?? []} emptyMessage="Belum ada pasangan periode yang memiliki hasil prediksi sekaligus realisasi aktual. Jalankan prediksi untuk periode yang sudah tercatat atau masukkan realisasi panen bulan berjalan." />
      )}
    </section>
  );
}
