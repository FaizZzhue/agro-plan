"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import type { AuditLogEntry } from "@/server/services/audit.service";

const CATEGORIES = [
  "ALL",
  "PRODUCTION",
  "ANOMALY",
  "MODEL",
  "FORECAST",
  "OPERATIONS",
] as const;

export function AuditLogView() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/audit");
      const json = (await res.json()) as {
        success: boolean;
        data?: AuditLogEntry[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat log aktivitas.");
        return;
      }
      setLogs(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((entry) => {
      if (category !== "ALL" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.actorName.toLowerCase().includes(q) ||
        entry.action.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q)
      );
    });
  }, [logs, category, search]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Log Audit &amp; Aktivitas Pengguna
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Jejak pencatatan produksi, tinjauan anomali, pelatihan model, dan
            pembaruan parameter oleh seluruh peran.
          </p>
        </div>
        <IconActionButton
          label="Muat ulang log audit"
          onClick={() => void loadLogs()}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </IconActionButton>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              type="button"
              size="sm"
              variant={category === cat ? "default" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {cat === "ALL" ? "Semua" : cat}
            </Button>
          ))}
        </div>

        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pengguna, aksi, atau blok..."
            className="h-9 rounded-xl pl-8 text-xs"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Waktu</th>
              <th className="px-4 py-3 text-center font-medium">Kategori</th>
              <th className="px-4 py-3 text-center font-medium">Pengguna</th>
              <th className="px-4 py-3 text-center font-medium">Aktivitas</th>
              <th className="px-4 py-3 text-center font-medium">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat log audit...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Belum ada aktivitas tercatat untuk filter ini.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center text-xs text-muted-foreground tabular-nums">
                    {new Date(row.timestamp).toLocaleString("id-ID")}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline">{row.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="font-medium">{row.actorName}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {row.actorRole}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center font-medium">
                    {row.action}
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-muted-foreground">
                    {row.detail}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
