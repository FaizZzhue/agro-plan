import { AnomaliesManager } from "@/features/anomalies/anomalies-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function AnomaliesPage() {
  const user = await requirePageRole(ALL_ROLES);

  return (
    <AnomaliesManager
      canReview={
        user.role === "ADMIN" ||
        user.role === "PENGELOLA" ||
        user.role === "SUPERVISOR"
      }
    />
  );
}
