import { WeighbridgeManager } from "@/features/weighbridge/weighbridge-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function WeighbridgePage() {
  const user = await requirePageRole(ALL_ROLES);
  return (
    <WeighbridgeManager
      canRecord={user.role === "ADMIN" || user.role === "PETUGAS_PENCATAT"}
      canVerify={user.role === "ADMIN" || user.role === "SUPERVISOR"}
    />
  );
}
