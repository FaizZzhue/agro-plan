"use client";

import { useState } from "react";
import { Power, PowerOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import type { TruckRow } from "@/features/master-ops/types";

type TrucksTabProps = {
  trucks: readonly TruckRow[];
  canManage: boolean;
  onCreate: (payload: { plateNumber: string; driverName: string; capacityTon: number; standardTareKg: number }) => Promise<void>;
  onToggle: (id: string, nextActive: boolean) => void;
};

export function TrucksTab({ trucks, canManage, onCreate, onToggle }: TrucksTabProps) {
  const [form, setForm] = useState({ plateNumber: "", driverName: "", capacityTon: "8", standardTareKg: "3450" });

  return (
    <div className="space-y-4">
      {canManage ? (
        <Card>
          <CardHeader><CardTitle>Tambah Armada Truk</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); void onCreate({ plateNumber: form.plateNumber, driverName: form.driverName, capacityTon: Number(form.capacityTon), standardTareKg: Number(form.standardTareKg) }).then(() => setForm({ plateNumber: "", driverName: "", capacityTon: "8", standardTareKg: "3450" })); }} className="grid gap-3 md:grid-cols-5">
              <Input required placeholder="No. Polisi (BM 8104 AP)" value={form.plateNumber} onChange={(e) => setForm({ ...form, plateNumber: e.target.value })} />
              <Input required placeholder="Nama sopir" value={form.driverName} onChange={(e) => setForm({ ...form, driverName: e.target.value })} />
              <Input required type="number" step="0.1" placeholder="Kapasitas (ton)" value={form.capacityTon} onChange={(e) => setForm({ ...form, capacityTon: e.target.value })} />
              <Input required type="number" step="10" placeholder="Tara Standar (kg)" value={form.standardTareKg} onChange={(e) => setForm({ ...form, standardTareKg: e.target.value })} />
              <Button type="submit">Simpan Truk</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-4 py-3 text-center font-medium">No. Polisi</th><th className="px-4 py-3 text-center font-medium">Sopir</th><th className="px-4 py-3 text-center font-medium">Kapasitas (ton)</th><th className="px-4 py-3 text-center font-medium">Tara Standar (kg)</th><th className="px-4 py-3 text-center font-medium">Status</th>{canManage ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}</tr>
          </thead>
          <tbody className="divide-y divide-border">
            {trucks.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.plateNumber}</td>
                <td className="px-4 py-3 text-center">{row.driverName}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.capacityTon.toFixed(1)}</td>
                <td className="px-4 py-3 text-center tabular-nums">{row.standardTareKg.toFixed(0)}</td>
                <td className="px-4 py-3 text-center"><Badge variant={row.isActive ? "secondary" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge></td>
                {canManage ? (
                  <td className="px-4 py-3 text-center">
                    <IconActionButton label={row.isActive ? `Nonaktifkan ${row.plateNumber}` : `Aktifkan ${row.plateNumber}`} tone={row.isActive ? "danger" : "primary"} onClick={() => onToggle(row.id, !row.isActive)}>
                      {row.isActive ? <PowerOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Power className="h-3.5 w-3.5" aria-hidden="true" />}
                    </IconActionButton>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
