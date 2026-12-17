import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function AnomaliesPage() {
  await requirePageRole(ALL_ROLES);

  return (
    <ModulePlaceholder
      title="Deteksi & Resolusi Anomali"
      description="Tinjau hasil pemindaian Isolation Forest untuk memisahkan outlier valid dari salah catat."
      plannedStage="Hari 4 — Isolation Forest"
      capabilities={[
        "Pemicu deteksi anomali melalui FastAPI (/anomalies/detect)",
        "Filter anomali berdasarkan status (OPEN, CONFIRMED_VALID, REJECTED) dan severity",
        "Alur persetujuan/penolakan oleh SUPERVISOR, PENGELOLA, dan ADMIN",
      ]}
    />
  );
}
