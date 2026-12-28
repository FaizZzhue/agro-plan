import { ProductionManager } from "@/features/production/production-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function ProductionPage() {
  const user = await requirePageRole(["ADMIN", "PETUGAS_PENCATAT"]);

  return (
    <ProductionManager
      canWrite={user.role === "ADMIN" || user.role === "PETUGAS_PENCATAT"}
    />
  );
}
