import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requirePageRole } from "@/server/auth/guards";
import { ALL_ROLES, getNavItemsForRole, ROLE_LABELS } from "@/server/auth/roles";

type DashboardPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function DashboardOverviewPage({
  searchParams,
}: DashboardPageProps) {
  const user = await requirePageRole(ALL_ROLES);
  const params = await searchParams;
  const accessibleModules = getNavItemsForRole(user.role);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Selamat datang, {user.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan akses AgroPlan untuk peran {ROLE_LABELS[user.role]}.
        </p>
      </div>

      {params.error === "forbidden" ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Anda dialihkan karena halaman sebelumnya tidak tersedia untuk peran{" "}
          {user.role}.
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Status Fondasi Sistem</CardTitle>
            <CardDescription>
              Autentikasi Auth.js dan RBAC server-side aktif untuk 4 peran.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Peran Aktif</span>
              <Badge>{user.role}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Modul Tersedia</span>
              <span className="font-medium text-foreground">
                {accessibleModules.length} modul
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Health Check</span>
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                GET /api/health
              </code>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tahap Implementasi Berikutnya</CardTitle>
            <CardDescription>
              Roadmap menuju integrasi dataset Mendeley & pipeline ML riil.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
              <li>Migrasi Prisma ke Supabase & seed akun/blok simulasi demo</li>
              <li>Audit dataset Mendeley & parser CSV fleksibel</li>
              <li>Pipeline Isolation Forest, RF vs XGBoost, dan SHAP</li>
              <li>Kalkulasi kebutuhan pemanen & armada + grafik Recharts</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
