"use client";

import { useCallback, useState } from "react";
import type { Role } from "@prisma/client";
import { UserCheck, UserPlus, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import { ROLE_OPTIONS, type UserRow } from "@/features/users/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function UsersManager({ currentUserId }: { currentUserId: string }) {
  const [notice, setNotice] = useState<string | null>(null);
  const [form, setForm] = useState<{ name: string; email: string; password: string; role: Role }>({ name: "", email: "", password: "", role: "PETUGAS_PENCATAT" });
  const [submitting, setSubmitting] = useState(false);

  const fetcher = useCallback(() => apiGet<UserRow[]>("/api/users", "Gagal memuat daftar pengguna."), []);
  const { data: users, loading, error, setError, reload } = useApiQuery<UserRow[]>(fetcher, []);

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true); setError(null); setNotice(null);
    const result = await apiPost("/api/users", form, "Gagal menambahkan pengguna.");
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    setForm({ name: "", email: "", password: "", role: "PETUGAS_PENCATAT" });
    setNotice("Pengguna baru berhasil ditambahkan.");
    await reload();
  }

  async function handleToggleActive(row: UserRow) {
    setError(null); setNotice(null);
    const result = await apiPatch(`/api/users/${row.id}`, { isActive: !row.isActive }, "Gagal mengubah status pengguna.");
    if (!result.ok) { setError(result.error); return; }
    setNotice(`Status akun ${row.email} diperbarui.`);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader title="Manajemen Pengguna & Peran (RBAC)" description="Kelola akun untuk 3 peran operasional perkebunan (Admin & Pengelola, Supervisor Lapangan, Petugas Pencatat)." onRefresh={() => void reload()} refreshLabel="Muat ulang daftar pengguna" />
      <AlertBanner error={error} notice={notice} />
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2 text-base"><UserPlus className="h-4 w-4 text-primary" aria-hidden="true" /><span>Tambah Akun Baru</span></CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleCreate(e)} className="grid gap-4 md:grid-cols-5">
            <Input required placeholder="Nama lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input required type="email" placeholder="email@agroplan.local" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input required type="password" minLength={8} placeholder="Kata sandi (min 8)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })} aria-label="Pilih peran" className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground">
              {ROLE_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Tambah Pengguna"}</Button>
          </form>
        </CardContent>
      </Card>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-4 py-3 text-center font-medium">Nama</th><th className="px-4 py-3 text-center font-medium">Email</th><th className="px-4 py-3 text-center font-medium">Peran</th><th className="px-4 py-3 text-center font-medium">Status</th><th className="px-4 py-3 text-center font-medium">Aksi</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={5} message="Memuat pengguna..." /> : users.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.name}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{row.email}</td>
                <td className="px-4 py-3 text-center"><Badge variant="secondary">{row.role}</Badge></td>
                <td className="px-4 py-3 text-center"><Badge variant={row.isActive ? "default" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge></td>
                <td className="px-4 py-3 text-center">
                  {row.id !== currentUserId ? (
                    <IconActionButton label={row.isActive ? `Nonaktifkan akun ${row.email}` : `Aktifkan akun ${row.email}`} tone={row.isActive ? "danger" : "primary"} onClick={() => void handleToggleActive(row)}>
                      {row.isActive ? <UserX className="h-3.5 w-3.5" aria-hidden="true" /> : <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                    </IconActionButton>
                  ) : <span className="text-xs text-muted-foreground">Akun Anda</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
