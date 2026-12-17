import { ProductionManager } from "@/features/production/production-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function ProductionPage() {
  const user = await requirePageRole(ALL_ROLES);

  return (
    <ProductionManager
      canWrite={user.role === "ADMIN" || user.role === "PETUGAS_PENCATAT"}
    />
  );
}
