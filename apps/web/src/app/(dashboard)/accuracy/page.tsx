import { AccuracyView } from "@/features/operations/accuracy-view";
import { requirePageRole } from "@/server/auth/guards";

export default async function AccuracyPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  return <AccuracyView />;
}
