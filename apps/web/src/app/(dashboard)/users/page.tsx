import { UsersManager } from "@/features/users/users-manager";
import { requirePageRole } from "@/server/auth/guards";

export default async function UsersPage() {
  const user = await requirePageRole(["ADMIN"]);
  return <UsersManager currentUserId={user.id} />;
}
