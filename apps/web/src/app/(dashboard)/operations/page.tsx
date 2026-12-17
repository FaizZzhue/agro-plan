import { OperationsManager } from "@/features/operations/operations-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function OperationsPage() {
  const user = await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return (
    <OperationsManager
      canEditParams={user.role === "ADMIN" || user.role === "PENGELOLA"}
    />
  );
}
