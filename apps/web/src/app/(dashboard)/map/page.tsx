import { PlantationMapView } from "@/features/map/plantation-map-view";
import { requirePageRole } from "@/server/auth/guards";

export default async function PlantationMapPage() {
  await requirePageRole(["ADMIN", "PENGELOLA", "SUPERVISOR"]);
  return <PlantationMapView />;
}
