"use client";

import { Plus, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createBatchRow, type AttendanceStatus, type BatchRow, type BlockCodeOption, type HarvesterOption } from "@/features/work-logs/types";

type BatchWorklogFormProps = {
  workDate: string;
  blockId: string;
  blocks: readonly BlockCodeOption[];
  harvesters: readonly HarvesterOption[];
  rows: readonly BatchRow[];
  onWorkDateChange: (v: string) => void;
  onBlockChange: (v: string) => void;
  onRowsChange: (next: BatchRow[]) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function BatchWorklogForm({ workDate, blockId, blocks, harvesters, rows, onWorkDateChange, onBlockChange, onRowsChange, onSubmit }: BatchWorklogFormProps) {
  const updateRow = (idx: number, patch: Partial<BatchRow>) => onRowsChange(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));

  return (
    <Card>
      <CardHeader><CardTitle>Input Cepat Multi-Baris Satu Tim Pemanen</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <Input type="date" aria-label="Tanggal kerja" value={workDate} onChange={(e) => onWorkDateChange(e.target.value)} />
            <select value={blockId} onChange={(e) => onBlockChange(e.target.value)} aria-label="Pilih blok" className="h-10 rounded-md border border-input bg-card px-3 text-sm">
              {blocks.map((b) => <option key={b.id} value={b.id}>{b.code}</option>)}
            </select>
            <Button type="button" variant="outline" onClick={() => {
              const nextH = harvesters[rows.length % Math.max(1, harvesters.length)];
              if (nextH) onRowsChange([...rows, createBatchRow(nextH.id, "1250", "20")]);
            }}>
              <Plus className="h-4 w-4" aria-hidden="true" /><span>Tambah Baris Pemanen</span>
            </Button>
          </div>
          <div className="space-y-2">
            {rows.map((row, idx) => (
              <div key={idx} className="grid gap-2 md:grid-cols-6">
                <select value={row.harvesterId} onChange={(e) => updateRow(idx, { harvesterId: e.target.value })} aria-label="Pemanen" className="h-10 rounded-md border border-input bg-card px-2 text-xs">
                  {harvesters.map((h) => <option key={h.id} value={h.id}>{h.employeeCode} — {h.name}</option>)}
                </select>
                <select value={row.attendance} onChange={(e) => updateRow(idx, { attendance: e.target.value as AttendanceStatus })} aria-label="Absensi" className="h-10 rounded-md border border-input bg-card px-2 text-xs">
                  <option value="HADIR">HADIR</option><option value="IZIN">IZIN</option><option value="SAKIT">SAKIT</option><option value="ALPA">ALPA</option>
                </select>
                <Input type="time" aria-label="Jam mulai" value={row.startTime} onChange={(e) => updateRow(idx, { startTime: e.target.value })} />
                <Input type="time" aria-label="Jam selesai" value={row.endTime} onChange={(e) => updateRow(idx, { endTime: e.target.value })} />
                <Input type="number" placeholder="Panen (kg)" value={row.harvestedKg} onChange={(e) => updateRow(idx, { harvestedKg: e.target.value })} />
                <Input type="number" placeholder="Brondolan (kg)" value={row.looseFruitKg} onChange={(e) => updateRow(idx, { looseFruitKg: e.target.value })} />
              </div>
            ))}
          </div>
          <div className="flex justify-end"><Button type="submit"><Save className="h-4 w-4" aria-hidden="true" /><span>Simpan Log Tim</span></Button></div>
        </form>
      </CardContent>
    </Card>
  );
}
