import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function ProductionPage() {
  await requirePageRole(ALL_ROLES);

  return (
    <ModulePlaceholder
      title="Produksi Bulanan & Impor CSV"
      description="Pencatatan produksi TBS manual dan unggah CSV fleksibel ke PostgreSQL + Supabase Storage."
      plannedStage="Hari 3 — Input & CSV"
      capabilities={[
        "Formulir input catatan bulanan per blok dengan validasi Zod",
        "Unggah CSV fleksibel (kolom inti + kolom tambahan Mendeley ke extraFeatures)",
        "Pemicu otomatis deteksi anomali setelah impor selesai",
      ]}
    />
  );
}
