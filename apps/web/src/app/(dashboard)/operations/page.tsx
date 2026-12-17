import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";

export default async function OperationsPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return (
    <ModulePlaceholder
      title="Perencanaan Tenaga Pemanen & Armada"
      description="Terjemahkan prediksi TBS menjadi kebutuhan HK pemanen, ritase harian, dan unit truk."
      plannedStage="Hari 7 — Kalkulasi Operasional"
      capabilities={[
        "Pengaturan OperationalParam (kapasitas HK, hari kerja, kapasitas truk, ritase, buffer)",
        "Kalkulasi deterministik kebutuhan pemanen dan armada per blok",
        "Riwayat rencana operasional tertaut dengan hasil prediksi",
      ]}
    />
  );
}
