import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, Clock, LogOut, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/features/auth/actions";
import { CollapsibleSidebar } from "@/features/dashboard/collapsible-sidebar";
import { MobileNav } from "@/features/dashboard/mobile-nav";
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
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const timeLabel = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  return (
    <div className="flex min-h-screen bg-background">
      <CollapsibleSidebar items={navItems} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <MobileNav items={navItems} />
            <div>
              <p className="text-xs text-muted-foreground">Selamat Datang</p>
              <p className="text-sm font-semibold leading-tight text-foreground">
                {user.name}
              </p>
            </div>
          </div>

          <Link
            href="/blocks"
            className="hidden h-10 w-full max-w-md items-center gap-2 rounded-xl border border-border bg-background px-3.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 lg:flex"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cari blok kebun, afdeling, atau catatan produksi...</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{timeLabel} WIB</span>
            </span>

            <Link
              href="/anomalies"
              title="Notifikasi Anomali"
              aria-label="Notifikasi Anomali"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="hidden items-center gap-2 rounded-xl border border-border bg-background px-2.5 py-1 sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {initials}
              </span>
              <Badge variant="secondary" className="text-[11px]">
                {ROLE_LABELS[user.role]}
              </Badge>
            </div>

            <form action={logoutAction} className="md:hidden">
              <Button type="submit" variant="outline" size="sm">
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </form>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
