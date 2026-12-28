import { DashboardOverview } from "@/features/dashboard/dashboard-overview";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES, ROLE_LABELS } from "@/server/auth/roles";

type DashboardPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function DashboardOverviewPage({
  searchParams,
}: DashboardPageProps) {
  const user = await requirePageRole(ALL_ROLES);
  const params = await searchParams;

  return (
    <DashboardOverview
      userName={user.name}
      userRole={user.role}
      roleLabel={ROLE_LABELS[user.role]}
      forbiddenNotice={params.error === "forbidden"}
    />
  );
}
