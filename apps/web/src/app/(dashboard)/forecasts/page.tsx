import { ForecastsManager } from "@/features/forecasts/forecasts-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function ForecastsPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);

  return <ForecastsManager />;
}
