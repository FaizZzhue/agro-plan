"use client";

import { useCallback, useState } from "react";
import { Pencil, Plus, PowerOff, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertBanner, FeatureHeader, TableStateRow } from "@/components/ui/feature-shell";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import { BlockFormCard } from "@/features/blocks/block-form-card";
import { EMPTY_BLOCK_FORM, toBlockFormState, type BlockFormState, type BlockRow } from "@/features/blocks/types";
import { useApiQuery } from "@/hooks/use-api-query";
import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api-client";

export function BlocksManager({ canCreate, canEdit, canDelete }: { canCreate: boolean; canEdit: boolean; canDelete: boolean }) {
  const [search, setSearch] = useState("");
  const [includeInactive, setIncludeInactive] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlockFormState>(EMPTY_BLOCK_FORM);
  const [submitting, setSubmitting] = useState(false);

  const fetcher = useCallback(() => {
    const qs = new URLSearchParams();
    if (search.trim()) qs.set("search", search.trim());
    if (includeInactive) qs.set("includeInactive", "true");
    return apiGet<BlockRow[]>(`/api/blocks?${qs.toString()}`, "Gagal memuat daftar blok.");
  }, [search, includeInactive]);

  const { data: blocks, loading, error, setError, reload } = useApiQuery<BlockRow[]>(fetcher, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true); setError(null); setNotice(null);
    const payload = {
      code: form.code, name: form.name, afdeling: form.afdeling, areaHa: Number(form.areaHa),
      plantingYear: Number(form.plantingYear), palmCount: form.palmCount ? Number(form.palmCount) : null, soilType: form.soilType.trim() || null,
    };
    const result = editingId
      ? await apiPatch(`/api/blocks/${editingId}`, payload, "Gagal menyimpan blok.")
      : await apiPost("/api/blocks", payload, "Gagal menyimpan blok.");
    setSubmitting(false);
    if (!result.ok) { setError(result.error); return; }
    setNotice(editingId ? "Perubahan blok tersimpan." : "Blok baru berhasil ditambahkan.");
    setForm(EMPTY_BLOCK_FORM); setEditingId(null); setShowForm(false);
    await reload();
  }

  async function handleDeactivate(row: BlockRow) {
    setError(null); setNotice(null);
    const result = await apiDelete(`/api/blocks/${row.id}`, "Gagal menonaktifkan blok.");
    if (!result.ok) { setError(result.error); return; }
    setNotice(`Blok ${row.code} dinonaktifkan.`);
    await reload();
  }

  return (
    <section className="space-y-6">
      <FeatureHeader
        title="Master Blok Perkebunan"
        description="Kelola daftar blok afdeling, luas panen efektif, dan tahun tanam."
        onRefresh={() => void reload()}
        refreshLabel="Muat ulang daftar blok"
        actions={canCreate ? (
          <Button type="button" onClick={() => { setEditingId(null); setForm(EMPTY_BLOCK_FORM); setShowForm((p) => !p); }}>
            <Plus className="h-4 w-4" aria-hidden="true" /><span>{showForm ? "Tutup Formulir" : "Tambah Blok"}</span>
          </Button>
        ) : null}
      />
      <AlertBanner error={error} notice={notice} />
      {showForm ? <BlockFormCard editingId={editingId} form={form} submitting={submitting} onChange={setForm} onSubmit={(e) => void handleSubmit(e)} onCancel={() => { setShowForm(false); setEditingId(null); }} /> : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex max-w-md flex-1 items-center gap-2">
          <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari kode, nama blok, atau afdeling..." />
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <input type="checkbox" checked={includeInactive} onChange={(e) => setIncludeInactive(e.target.checked)} />Tampilkan nonaktif
        </label>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Kode</th><th className="px-4 py-3 text-center font-medium">Nama Blok</th><th className="px-4 py-3 text-center font-medium">Afdeling</th><th className="px-4 py-3 text-center font-medium">Luas (ha)</th><th className="px-4 py-3 text-center font-medium">Tahun Tanam</th><th className="px-4 py-3 text-center font-medium">Status</th>
              {canEdit || canDelete ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? <TableStateRow colSpan={7} message="Memuat daftar blok..." /> : blocks.length === 0 ? <TableStateRow colSpan={7} message="Belum ada data blok yang cocok." /> : blocks.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.code}</td>
                <td className="px-4 py-3 text-center">{row.name}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{row.afdeling}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.areaHa.toFixed(2)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.plantingYear}</td>
                <td className="px-4 py-3 text-center"><Badge variant={row.isActive ? "secondary" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge></td>
                {canEdit || canDelete ? (
                  <td className="px-4 py-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1.5">
                      {canEdit ? <IconActionButton label={`Edit blok ${row.code}`} tone="primary" onClick={() => { setEditingId(row.id); setForm(toBlockFormState(row)); setShowForm(true); setNotice(null); }}><Pencil className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton> : null}
                      {canDelete && row.isActive ? <IconActionButton label={`Nonaktifkan blok ${row.code}`} tone="danger" onClick={() => void handleDeactivate(row)}><PowerOff className="h-3.5 w-3.5" aria-hidden="true" /></IconActionButton> : null}
                    </div>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
