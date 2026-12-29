import { ReconciliationManager } from "@/features/reconciliation/reconciliation-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function ReconciliationPage() {
  const user = await requirePageRole(ALL_ROLES);
  return (
    <ReconciliationManager
      canCommit={user.role === "ADMIN" || user.role === "PENGELOLA"}
    />
  );
}
