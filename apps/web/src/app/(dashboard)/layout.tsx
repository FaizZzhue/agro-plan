import { redirect } from "next/navigation";
import { LogOut, Sprout } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/features/auth/actions";
import { SidebarNav } from "@/features/dashboard/sidebar-nav";
import { getAuthenticatedUser } from "@/server/auth/guards";
import { getNavItemsForRole, ROLE_LABELS } from "@/server/auth/roles";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/login");
  }

  const navItems = getNavItemsForRole(user.role);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card p-4 md:flex md:flex-col">
        <div className="mb-6 flex items-center gap-2 px-2 py-1 text-primary">
          <Sprout className="h-5 w-5" aria-hidden="true" />
          <span className="text-base font-semibold tracking-tight">
            AgroPlan
          </span>
        </div>

        <div className="flex-1">
          <SidebarNav items={navItems} />
        </div>

        <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">{user.name}</p>
          <p className="truncate">{user.email}</p>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary md:hidden">
              AgroPlan
            </span>
            <Badge variant="secondary">{ROLE_LABELS[user.role]}</Badge>
          </div>

          <form action={logoutAction}>
            <Button type="submit" variant="outline" size="sm">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Keluar</span>
            </Button>
          </form>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
