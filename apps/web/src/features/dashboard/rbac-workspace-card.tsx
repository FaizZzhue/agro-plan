"use client";

import Link from "next/link";
import { ChevronRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROLE_WORKSPACES } from "@/features/dashboard/types";

export function RbacWorkspaceCard({ roleUserCounts }: { roleUserCounts?: Record<string, number> }) {
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Ringkasan Akses &amp; Ruang Kerja 3 Peran (RBAC)</span>
          </CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">Setiap peran hanya menerima halaman &amp; fitur sesuai tugas operasionalnya di kebun.</p>
        </div>
        <Link href="/users" className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-3 text-xs font-medium text-foreground hover:bg-secondary">
          <span>Kelola Pengguna</span><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        {ROLE_WORKSPACES.map((item) => (
          <div key={item.role} className="flex flex-col justify-between rounded-xl border border-border bg-background/60 p-3.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">{item.title}</span>
                <Badge variant="secondary" className="text-[10px]">{roleUserCounts?.[item.role] ?? 0} akun</Badge>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">{item.focus}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {item.modules.map((mod) => <Badge key={mod} variant="outline" className="bg-card text-[10px] font-normal">{mod}</Badge>)}
              </div>
            </div>
            <Link href={item.primaryHref} className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline">
              <span>Buka Modul Utama</span><ChevronRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
