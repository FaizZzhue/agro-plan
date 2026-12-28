"use client";

import { useState } from "react";
import { Power, PowerOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";
import type { HarvesterRow } from "@/features/master-ops/types";

type HarvestersTabProps = {
  harvesters: readonly HarvesterRow[];
  canManage: boolean;
  onCreate: (payload: { employeeCode: string; name: string; afdeling: string; phone: string }) => Promise<void>;
  onToggle: (id: string, nextActive: boolean) => void;
};

export function HarvestersTab({ harvesters, canManage, onCreate, onToggle }: HarvestersTabProps) {
  const [form, setForm] = useState({ employeeCode: "", name: "", afdeling: "Afdeling 1", phone: "" });

  return (
    <div className="space-y-4">
      {canManage ? (
        <Card>
          <CardHeader><CardTitle>Tambah Pemanen</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); void onCreate(form).then(() => setForm({ employeeCode: "", name: "", afdeling: "Afdeling 1", phone: "" })); }} className="grid gap-3 md:grid-cols-5">
              <Input required placeholder="Kode (PMN-007)" value={form.employeeCode} onChange={(e) => setForm({ ...form, employeeCode: e.target.value })} />
              <Input required placeholder="Nama pemanen" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input required placeholder="Afdeling" value={form.afdeling} onChange={(e) => setForm({ ...form, afdeling: e.target.value })} />
              <Input placeholder="No. HP (opsional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <Button type="submit">Simpan Pemanen</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr><th className="px-4 py-3 text-center font-medium">Kode</th><th className="px-4 py-3 text-center font-medium">Nama</th><th className="px-4 py-3 text-center font-medium">Afdeling</th><th className="px-4 py-3 text-center font-medium">Telepon</th><th className="px-4 py-3 text-center font-medium">Status</th>{canManage ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}</tr>
          </thead>
          <tbody className="divide-y divide-border">
            {harvesters.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-4 py-3 text-center font-medium">{row.employeeCode}</td>
                <td className="px-4 py-3 text-center">{row.name}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{row.afdeling}</td>
                <td className="px-4 py-3 text-center text-muted-foreground">{row.phone ?? "-"}</td>
                <td className="px-4 py-3 text-center"><Badge variant={row.isActive ? "secondary" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge></td>
                {canManage ? (
                  <td className="px-4 py-3 text-center">
                    <IconActionButton label={row.isActive ? `Nonaktifkan ${row.name}` : `Aktifkan ${row.name}`} tone={row.isActive ? "danger" : "primary"} onClick={() => onToggle(row.id, !row.isActive)}>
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
