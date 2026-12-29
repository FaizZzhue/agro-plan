"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { BlockFormState } from "@/features/blocks/types";

type BlockFormCardProps = {
  editingId: string | null;
  form: BlockFormState;
  submitting: boolean;
  onChange: (next: BlockFormState) => void;
  onSubmit: (event: React.FormEvent) => void;
  onCancel: () => void;
};

export function BlockFormCard({ editingId, form, submitting, onChange, onSubmit, onCancel }: BlockFormCardProps) {
  return (
    <Card>
      <CardHeader><CardTitle>{editingId ? "Edit Blok" : "Tambah Blok Baru"}</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-3">
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Kode Blok *</label><Input required value={form.code} onChange={(e) => onChange({ ...form, code: e.target.value })} placeholder="AFD1-B03" /></div>
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Nama Blok *</label><Input required value={form.name} onChange={(e) => onChange({ ...form, name: e.target.value })} placeholder="Blok Sawit Utara 03" /></div>
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Afdeling *</label><Input required value={form.afdeling} onChange={(e) => onChange({ ...form, afdeling: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Luas (ha) *</label><Input required type="number" step="0.01" min="0.1" value={form.areaHa} onChange={(e) => onChange({ ...form, areaHa: e.target.value })} placeholder="42.50" /></div>
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Tahun Tanam *</label><Input required type="number" min="1980" max="2035" value={form.plantingYear} onChange={(e) => onChange({ ...form, plantingYear: e.target.value })} /></div>
          <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Populasi Pohon (opsional)</label><Input type="number" min="1" value={form.palmCount} onChange={(e) => onChange({ ...form, palmCount: e.target.value })} placeholder="5500" /></div>
          <div className="space-y-1 md:col-span-2"><label className="text-xs font-medium text-muted-foreground">Jenis Tanah (opsional)</label><Input value={form.soilType} onChange={(e) => onChange({ ...form, soilType: e.target.value })} placeholder="Mineral Podsolik / Aluvial" /></div>
          <div className="flex items-end justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
            <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
