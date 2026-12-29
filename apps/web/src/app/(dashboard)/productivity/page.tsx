import { ProductivityView } from "@/features/operations/productivity-view";
import { requirePageRole } from "@/server/auth/guards";

export default async function ProductivityPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  return <ProductivityView />;
}
