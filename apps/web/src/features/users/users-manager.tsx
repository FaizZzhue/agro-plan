"use client";

import { useCallback, useEffect, useState } from "react";
import type { Role } from "@prisma/client";
import { UserCheck, UserPlus, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type UserRow = {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
};

type UsersManagerProps = {
  currentUserId: string;
};

const ROLE_OPTIONS: readonly Role[] = [
  "ADMIN",
  "SUPERVISOR",
  "PETUGAS_PENCATAT",
];

export function UsersManager({ currentUserId }: UsersManagerProps) {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("PETUGAS_PENCATAT");
  const [submitting, setSubmitting] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/users");
      const json = (await res.json()) as {
        success: boolean;
        data?: UserRow[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat daftar pengguna.");
        return;
      }
      setUsers(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const json = (await res.json()) as {
        success: boolean;
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal menambahkan pengguna.");
        return;
      }
      setName("");
      setEmail("");
      setPassword("");
      setNotice("Pengguna baru berhasil ditambahkan.");
      await loadUsers();
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleActive(row: UserRow) {
    setError(null);
    setNotice(null);
    const res = await fetch(`/api/users/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !row.isActive }),
    });
    const json = (await res.json()) as {
      success: boolean;
      error?: { message: string };
    };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal mengubah status pengguna.");
      return;
    }
    setNotice(`Status akun ${row.email} diperbarui.`);
    await loadUsers();
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Manajemen Pengguna & Peran (RBAC)
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola akun untuk 3 peran operasional perkebunan (Admin &amp;
          Pengelola, Supervisor Lapangan, Petugas Pencatat).
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="rounded-md border border-primary/30 bg-secondary px-4 py-3 text-sm text-foreground">
          {notice}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <UserPlus className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Tambah Akun Baru</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid gap-4 md:grid-cols-5">
            <Input
              required
              placeholder="Nama lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              required
              type="email"
              placeholder="email@agroplan.local"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              required
              type="password"
              minLength={8}
              placeholder="Kata sandi (min 8)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Tambah Pengguna"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Nama</th>
              <th className="px-4 py-3 text-center font-medium">Email</th>
              <th className="px-4 py-3 text-center font-medium">Peran</th>
              <th className="px-4 py-3 text-center font-medium">Status</th>
              <th className="px-4 py-3 text-center font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat pengguna...
                </td>
              </tr>
            ) : (
              users.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center font-medium">
                    {row.name}
                  </td>
                  <td className="px-4 py-3 text-center text-muted-foreground">
                    {row.email}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="secondary">{row.role}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={row.isActive ? "default" : "outline"}>
                      {row.isActive ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.id !== currentUserId ? (
                      <IconActionButton
                        label={
                          row.isActive
                            ? `Nonaktifkan akun ${row.email}`
                            : `Aktifkan akun ${row.email}`
                        }
                        tone={row.isActive ? "danger" : "primary"}
                        onClick={() => void handleToggleActive(row)}
                      >
                        {row.isActive ? (
                          <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <UserCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                      </IconActionButton>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Akun Anda
                      </span>
                    )}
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
