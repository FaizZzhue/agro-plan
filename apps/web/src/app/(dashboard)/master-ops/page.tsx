import { MasterOpsManager } from "@/features/master-ops/master-ops-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function MasterOpsPage() {
  const user = await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  return <MasterOpsManager canManage={user.role === "ADMIN"} />;
}
