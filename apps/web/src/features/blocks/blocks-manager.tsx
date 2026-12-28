"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, PowerOff, RefreshCw, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type BlockRow = {
  id: string;
  code: string;
  name: string;
  afdeling: string;
  areaHa: number;
  plantingYear: number;
  palmCount: number | null;
  soilType: string | null;
  isActive: boolean;
};

type BlocksManagerProps = {
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

type FormState = {
  code: string;
  name: string;
  afdeling: string;
  areaHa: string;
  plantingYear: string;
  palmCount: string;
  soilType: string;
};

const EMPTY_FORM: FormState = {
  code: "",
  name: "",
  afdeling: "Afdeling 1",
  areaHa: "",
  plantingYear: "2015",
  palmCount: "",
  soilType: "",
};

export function BlocksManager({
  canCreate,
  canEdit,
  canDelete,
}: BlocksManagerProps) {
  const [blocks, setBlocks] = useState<BlockRow[]>([]);
  const [search, setSearch] = useState("");
  const [includeInactive, setIncludeInactive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const loadBlocks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set("search", search.trim());
      if (includeInactive) qs.set("includeInactive", "true");
      const res = await fetch(`/api/blocks?${qs.toString()}`);
      const json = (await res.json()) as {
        success: boolean;
        data?: BlockRow[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat daftar blok.");
        return;
      }
      setBlocks(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [search, includeInactive]);

  useEffect(() => {
    void loadBlocks();
  }, [loadBlocks]);

  function openEdit(row: BlockRow) {
    setEditingId(row.id);
    setForm({
      code: row.code,
      name: row.name,
      afdeling: row.afdeling,
      areaHa: String(row.areaHa),
      plantingYear: String(row.plantingYear),
      palmCount: row.palmCount !== null ? String(row.palmCount) : "",
      soilType: row.soilType ?? "",
    });
    setShowForm(true);
    setNotice(null);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const payload = {
        code: form.code,
        name: form.name,
        afdeling: form.afdeling,
        areaHa: Number(form.areaHa),
        plantingYear: Number(form.plantingYear),
        palmCount: form.palmCount ? Number(form.palmCount) : null,
        soilType: form.soilType.trim() || null,
      };
      const url = editingId ? `/api/blocks/${editingId}` : "/api/blocks";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        success: boolean;
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal menyimpan blok.");
        return;
      }
      setNotice(
        editingId ? "Perubahan blok tersimpan." : "Blok baru berhasil ditambahkan.",
      );
      setForm(EMPTY_FORM);
      setEditingId(null);
      setShowForm(false);
      await loadBlocks();
    } catch {
      setError("Gagal menghubungi server saat menyimpan blok.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeactivate(row: BlockRow) {
    setError(null);
    setNotice(null);
    const res = await fetch(`/api/blocks/${row.id}`, { method: "DELETE" });
    const json = (await res.json()) as {
      success: boolean;
      error?: { message: string };
    };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal menonaktifkan blok.");
      return;
    }
    setNotice(`Blok ${row.code} dinonaktifkan.`);
    await loadBlocks();
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Master Blok Perkebunan
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Kelola daftar blok afdeling, luas panen efektif, dan tahun tanam.
          </p>
        </div>

        {canCreate ? (
          <Button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(EMPTY_FORM);
              setShowForm((prev) => !prev);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showForm ? "Tutup Formulir" : "Tambah Blok"}</span>
          </Button>
        ) : null}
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

      {showForm ? (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Edit Blok" : "Tambah Blok Baru"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="grid gap-4 md:grid-cols-3"
            >
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Kode Blok *
                </label>
                <Input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder="AFD1-B03"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Nama Blok *
                </label>
                <Input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Blok Sawit Utara 03"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Afdeling *
                </label>
                <Input
                  required
                  value={form.afdeling}
                  onChange={(e) =>
                    setForm({ ...form, afdeling: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Luas (ha) *
                </label>
                <Input
                  required
                  type="number"
                  step="0.01"
                  min="0.1"
                  value={form.areaHa}
                  onChange={(e) => setForm({ ...form, areaHa: e.target.value })}
                  placeholder="42.50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Tahun Tanam *
                </label>
                <Input
                  required
                  type="number"
                  min="1980"
                  max="2035"
                  value={form.plantingYear}
                  onChange={(e) =>
                    setForm({ ...form, plantingYear: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Populasi Pohon (opsional)
                </label>
                <Input
                  type="number"
                  min="1"
                  value={form.palmCount}
                  onChange={(e) =>
                    setForm({ ...form, palmCount: e.target.value })
                  }
                  placeholder="5500"
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">
                  Jenis Tanah (opsional)
                </label>
                <Input
                  value={form.soilType}
                  onChange={(e) =>
                    setForm({ ...form, soilType: e.target.value })
                  }
                  placeholder="Mineral Podsolik / Aluvial"
                />
              </div>
              <div className="flex items-end justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                >
                  Batal
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Menyimpan..." : "Simpan"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <Search
            className="h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode, nama blok, atau afdeling..."
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={includeInactive}
              onChange={(e) => setIncludeInactive(e.target.checked)}
            />
            Tampilkan nonaktif
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadBlocks()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Muat Ulang</span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Kode</th>
              <th className="px-4 py-3 text-center font-medium">Nama Blok</th>
              <th className="px-4 py-3 text-center font-medium">Afdeling</th>
              <th className="px-4 py-3 text-center font-medium">Luas (ha)</th>
              <th className="px-4 py-3 text-center font-medium">Tahun Tanam</th>
              <th className="px-4 py-3 text-center font-medium">Status</th>
              {canEdit || canDelete ? (
                <th className="px-4 py-3 text-center font-medium">Aksi</th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat daftar blok...
                </td>
              </tr>
            ) : blocks.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Belum ada data blok yang cocok.
                </td>
              </tr>
            ) : (
              blocks.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center font-medium">{row.code}</td>
                  <td className="px-4 py-3 text-center">{row.name}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground">
                    {row.afdeling}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.areaHa.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.plantingYear}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={row.isActive ? "secondary" : "outline"}>
                      {row.isActive ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </td>
                  {canEdit || canDelete ? (
                    <td className="px-4 py-3 text-center">
                      <div className="inline-flex items-center justify-center gap-1.5">
                        {canEdit ? (
                          <IconActionButton
                            label={`Edit blok ${row.code}`}
                            tone="primary"
                            onClick={() => openEdit(row)}
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </IconActionButton>
                        ) : null}
                        {canDelete && row.isActive ? (
                          <IconActionButton
                            label={`Nonaktifkan blok ${row.code}`}
                            tone="danger"
                            onClick={() => void handleDeactivate(row)}
                          >
                            <PowerOff
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </IconActionButton>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
