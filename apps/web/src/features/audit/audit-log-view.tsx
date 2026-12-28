"use client";

import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AlertBanner, FeatureHeader, FilterPills, TableStateRow } from "@/components/ui/feature-shell";
import { Input } from "@/components/ui/input";
import { AUDIT_CATEGORIES, type AuditCategory } from "@/features/audit/constants";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet } from "@/lib/api-client";
import type { AuditLogEntry } from "@/server/services/audit.service";

export function AuditLogView() {
  const [category, setCategory] = useState<AuditCategory>("ALL");
  const [search, setSearch] = useState("");
  const fetcher = useCallback(() => apiGet<AuditLogEntry[]>("/api/audit", "Gagal memuat log aktivitas."), []);
  const { data: logs, loading, error, reload } = useApiQuery<AuditLogEntry[]>(fetcher, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((entry) => {
      if (category !== "ALL" && entry.category !== category) return false;
      if (!q) return true;
      return entry.actorName.toLowerCase().includes(q) || entry.action.toLowerCase().includes(q) || entry.detail.toLowerCase().includes(q);
    });
  }, [logs, category, search]);

  return (
    <section className="space-y-6">
      <FeatureHeader title="Log Audit & Aktivitas Pengguna" description="Jejak pencatatan produksi, tinjauan anomali, pelatihan model, dan pembaruan parameter oleh seluruh peran." onRefresh={() => void reload()} refreshLabel="Muat ulang log audit" />
      <AlertBanner error={error} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterPills options={AUDIT_CATEGORIES} value={category} onChange={setCategory} />
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari pengguna, aksi, atau blok..." className="h-9 rounded-xl pl-8 text-xs" />
        </div>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-4 py-3 text-center font-medium">Waktu</th><th className="px-4 py-3 text-center font-medium">Kategori</th><th className="px-4 py-3 text-center font-medium">Pengguna</th><th className="px-4 py-3 text-center font-medium">Aktivitas</th><th className="px-4 py-3 text-center font-medium">Detail</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={5} message="Memuat log audit..." /> : filtered.length === 0 ? <TableStateRow colSpan={5} message="Belum ada aktivitas tercatat untuk filter ini." /> : filtered.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center text-xs text-muted-foreground tabular-nums">{new Date(row.timestamp).toLocaleString("id-ID")}</td>
                <td className="px-4 py-3 text-center"><Badge variant="outline">{row.category}</Badge></td>
                <td className="px-4 py-3 text-center"><div className="font-medium">{row.actorName}</div><div className="text-[11px] text-muted-foreground">{row.actorRole}</div></td>
                <td className="px-4 py-3 text-center font-medium">{row.action}</td>
                <td className="px-4 py-3 text-center text-xs text-muted-foreground">{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
