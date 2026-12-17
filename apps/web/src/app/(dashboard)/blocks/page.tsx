import { BlocksManager } from "@/features/blocks/blocks-manager";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES } from "@/server/auth/roles";

export default async function BlocksPage() {
  const user = await requirePageRole(ALL_ROLES);

  return (
    <BlocksManager
      canCreate={user.role === "ADMIN"}
      canEdit={user.role === "ADMIN" || user.role === "PENGELOLA"}
      canDelete={user.role === "ADMIN"}
    />
  );
}
