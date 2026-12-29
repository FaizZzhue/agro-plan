"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { OptionItem, Stage1FormState, WeighTicketRow } from "@/features/weighbridge/types";

type Stage1FormCardProps = {
  stage1: Stage1FormState;
  blocks: readonly OptionItem[];
  trucks: readonly OptionItem[];
  onChange: (next: Stage1FormState) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function Stage1FormCard({ stage1, blocks, trucks, onChange, onSubmit }: Stage1FormCardProps) {
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2"><Plus className="h-4 w-4 text-primary" aria-hidden="true" /><span>Input Timbang 1 (Bruto &amp; SPB)</span></CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-4">
          <Input required placeholder="No. Tiket" value={stage1.ticketNumber} onChange={(e) => onChange({ ...stage1, ticketNumber: e.target.value })} />
          <Input placeholder="No. SPB" value={stage1.spbNumber} onChange={(e) => onChange({ ...stage1, spbNumber: e.target.value })} />
          <select value={stage1.blockId} onChange={(e) => onChange({ ...stage1, blockId: e.target.value })} aria-label="Pilih blok" className="h-10 rounded-md border border-input bg-card px-3 text-sm">
            {blocks.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
          </select>
          <select value={stage1.truckId} onChange={(e) => onChange({ ...stage1, truckId: e.target.value })} aria-label="Pilih truk" className="h-10 rounded-md border border-input bg-card px-3 text-sm">
            {trucks.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <Input required type="number" placeholder="Bruto (kg)" value={stage1.brutoKg} onChange={(e) => onChange({ ...stage1, brutoKg: e.target.value })} />
          <Input required type="number" placeholder="Jumlah Janjang" value={stage1.bunchCount} onChange={(e) => onChange({ ...stage1, bunchCount: e.target.value })} />
          <Input type="number" placeholder="Taksasi TPH (kg)" value={stage1.tphEstimateKg} onChange={(e) => onChange({ ...stage1, tphEstimateKg: e.target.value })} />
          <Button type="submit">Simpan Timbang 1</Button>
        </form>
      </CardContent>
    </Card>
  );
}

type Stage2FormCardProps = {
  target: WeighTicketRow;
  taraKg: string;
  refaksiPct: string;
  onTaraChange: (v: string) => void;
  onRefaksiChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};

export function Stage2FormCard({ target, taraKg, refaksiPct, onTaraChange, onRefaksiChange, onSubmit, onCancel }: Stage2FormCardProps) {
  return (
    <Card>
      <CardHeader><CardTitle>Selesaikan Timbang 2 (Tara &amp; Sortasi) — {target.ticketNumber}</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-4">
          <Input required type="number" placeholder="Tara (kg)" value={taraKg} onChange={(e) => onTaraChange(e.target.value)} />
          <Input required type="number" step="0.5" placeholder="Refaksi (%)" value={refaksiPct} onChange={(e) => onRefaksiChange(e.target.value)} />
          <Button type="submit">Hitung Netto &amp; Simpan</Button>
          <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>
        </form>
      </CardContent>
    </Card>
  );
}
