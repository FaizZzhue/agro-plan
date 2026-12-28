import { SettingsView } from "@/features/settings/settings-view";
import { requirePageRole } from "@/server/auth/guards";
import {
  ALL_ROLES,
  getNavItemsForRole,
  ROLE_LABELS,
} from "@/server/auth/roles";

export default async function SettingsPage() {
  const user = await requirePageRole(ALL_ROLES);
  const navLabels = getNavItemsForRole(user.role).map((item) => item.label);

  return (
    <SettingsView
      userName={user.name}
      userEmail={user.email}
      role={user.role}
      roleLabel={ROLE_LABELS[user.role]}
      accessibleRoutes={navLabels}
    />
  );
}
