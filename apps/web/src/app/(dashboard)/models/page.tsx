import { ModelsManager } from "@/features/models/models-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function ModelsPage() {
  const user = await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return (
    <ModelsManager
      canTrain={user.role === "ADMIN"}
      canActivate={user.role === "ADMIN" || user.role === "PENGELOLA"}
    />
  );
}
