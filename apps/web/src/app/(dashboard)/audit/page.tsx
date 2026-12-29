import { AuditLogView } from "@/features/audit/audit-log-view";
import { requirePageRole } from "@/server/auth/guards";

export default async function AuditPage() {
  await requirePageRole(["ADMIN", "PENGELOLA"]);
  return <AuditLogView />;
}
