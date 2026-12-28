import { WorkLogsManager } from "@/features/work-logs/worklogs-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function WorkLogsPage() {
  const user = await requirePageRole(ALL_ROLES);
  return (
    <WorkLogsManager
      canRecord={
        user.role === "ADMIN" ||
        user.role === "SUPERVISOR" ||
        user.role === "PETUGAS_PENCATAT"
      }
      canVerify={user.role === "ADMIN" || user.role === "SUPERVISOR"}
    />
  );
}
