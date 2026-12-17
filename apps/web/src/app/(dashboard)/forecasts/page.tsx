import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";

export default async function ForecastsPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return (
    <ModulePlaceholder
      title="Prediksi TBS & Penjelasan SHAP"
      description="Proyeksi hasil panen bulanan per blok lengkap dengan narasi faktor pendorong non-teknis."
      plannedStage="Hari 6 — Prediksi & SHAP"
      capabilities={[
        "Inferensi menggunakan ModelVersion aktif (/predict-explain)",
        "Visualisasi kontribusi SHAP positif/negatif dalam bahasa operasional kebun",
        "Mekanisme fallback ke prediksi terakhir saat container ML mengalami cold start",
      ]}
    />
  );
}
