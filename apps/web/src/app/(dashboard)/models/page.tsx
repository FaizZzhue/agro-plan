import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";

export default async function ModelsPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return (
    <ModulePlaceholder
      title="Manajemen & Komparasi Model ML"
      description="Latih dan bandingkan Random Forest vs XGBoost dengan time-based split."
      plannedStage="Hari 5 — Training & Model Registry"
      capabilities={[
        "Pemicu pelatihan komparatif dengan time-based split (ADMIN & PENGELOLA)",
        "Tabel perbandingan metrik MAE, RMSE, MAPE, dan R2 serta path artefak .joblib",
        "Aktivasi satu ModelVersion aktif secara atomik",
      ]}
    />
  );
}
