"use client";

import { useCallback, useState } from "react";
import { PanelLeftOpen, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertBanner } from "@/components/ui/feature-shell";
import { BlocksStatusTable } from "@/features/dashboard/blocks-status-table";
import { DailyOpsStrip } from "@/features/dashboard/daily-ops-strip";
import { EstateSummaryPanel } from "@/features/dashboard/estate-summary-panel";
import { ProductionChartsRow } from "@/features/dashboard/production-charts-row";
import { RbacWorkspaceCard } from "@/features/dashboard/rbac-workspace-card";
import { RoleKpiStrip } from "@/features/dashboard/role-kpi-strip";
import type { DashboardData, DashboardOverviewProps } from "@/features/dashboard/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet } from "@/lib/api-client";

export function DashboardOverview({ userRole, forbiddenNotice }: DashboardOverviewProps) {
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const fetcher = useCallback(() => apiGet<DashboardData>("/api/dashboard", "Gagal memuat ringkasan dashboard."), []);
  const { data, loading, error, reload } = useApiQuery<DashboardData | null>(fetcher, null);

  if (loading && !data) {
    return <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">Memuat ringkasan operasional &amp; citra satelit kebun...</div>;
  }

  if (error && !data) {
    return (
      <div className="space-y-4">
        <AlertBanner error={error} />
        <Button type="button" onClick={() => void reload()}><RefreshCw className="h-4 w-4" aria-hidden="true" /><span>Coba Muat Ulang</span></Button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-4">
      {forbiddenNotice ? <AlertBanner error="Anda dialihkan karena halaman sebelumnya tidak tersedia untuk peran akun Anda." /> : null}
      <div className="flex flex-col gap-5 xl:flex-row">
        {!panelCollapsed ? (
          <EstateSummaryPanel data={data} onCollapse={() => setPanelCollapsed(true)} />
        ) : (
          <div className="shrink-0">
            <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => setPanelCollapsed(false)}>
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" /><span>Panel Kebun</span>
            </Button>
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-5">
          <RoleKpiStrip data={data} userRole={userRole} />
          {data.dailyOps ? <DailyOpsStrip dailyOps={data.dailyOps} userRole={userRole} /> : null}
          {userRole === "ADMIN" || userRole === "PENGELOLA" ? <RbacWorkspaceCard roleUserCounts={data.roleUserCounts} /> : null}
          <ProductionChartsRow data={data} onRefresh={() => void reload()} />
          <BlocksStatusTable blocks={data.mapBlocks} />
        </div>
      </div>
    </div>
  );
}
