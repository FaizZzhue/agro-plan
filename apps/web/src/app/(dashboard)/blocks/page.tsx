import { BlocksManager } from "@/features/blocks/blocks-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function BlocksPage() {
  const user = await requirePageRole([
    "ADMIN",
    "PENGELOLA",
    "PETUGAS_PENCATAT",
  ]);

  return (
    <BlocksManager
      canCreate={user.role === "ADMIN"}
      canEdit={user.role === "ADMIN" || user.role === "PENGELOLA"}
      canDelete={user.role === "ADMIN"}
    />
  );
}
