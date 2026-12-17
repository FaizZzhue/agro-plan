import { ModulePlaceholder } from "@/features/dashboard/module-placeholder";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function BlocksPage() {
  await requirePageRole(ALL_ROLES);

  return (
    <ModulePlaceholder
      title="Master Blok Perkebunan"
      description="Kelola daftar blok afdeling, luas tanam, tahun tanam, dan populasi pohon."
      plannedStage="Hari 3 — Master Data"
      capabilities={[
        "Daftar blok dengan filter afdeling dan status aktif",
        "Tambah dan ubah metadata blok (ADMIN & PENGELOLA)",
        "Ringkasan histori catatan produksi per blok",
      ]}
    />
  );
}
