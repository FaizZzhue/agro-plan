"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Plus, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type WorkLogRow = {
  id: string;
  workDate: string;
  attendance: "HADIR" | "IZIN" | "SAKIT" | "ALPA";
  effectiveHours: number;
  harvestedKg: number;
  looseFruitKg: number;
  excessBasisKg: number;
  estimatedWageIdr: number;
  isVerified: boolean;
  block: { code: string };
  harvester: { employeeCode: string; name: string };
};

type BatchRow = {
  harvesterId: string;
  attendance: "HADIR" | "IZIN" | "SAKIT" | "ALPA";
  startTime: string;
  endTime: string;
  breakMinutes: string;
  harvestedKg: string;
  looseFruitKg: string;
};

type WorkLogsManagerProps = {
  canRecord: boolean;
  canVerify: boolean;
};

export function WorkLogsManager({ canRecord, canVerify }: WorkLogsManagerProps) {
  const [logs, setLogs] = useState<WorkLogRow[]>([]);
  const [blocks, setBlocks] = useState<Array<{ id: string; code: string }>>([]);
  const [harvesters, setHarvesters] = useState<Array<{ id: string; employeeCode: string; name: string }>>([]);
  const [workDate, setWorkDate] = useState(new Date().toISOString().slice(0, 10));
  const [blockId, setBlockId] = useState("");
  const [rows, setRows] = useState<BatchRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [lRes, bRes, mRes] = await Promise.all([
        fetch("/api/work-logs"),
        fetch("/api/blocks"),
        fetch("/api/master-ops"),
      ]);
      const lJson = (await lRes.json()) as { success: boolean; data?: WorkLogRow[] };
      const bJson = (await bRes.json()) as { success: boolean; data?: Array<{ id: string; code: string }> };
      const mJson = (await mRes.json()) as { success: boolean; data?: { harvesters: Array<{ id: string; employeeCode: string; name: string }> } };

      if (lJson.success && lJson.data) setLogs(lJson.data);
      if (bJson.success && bJson.data) {
        setBlocks(bJson.data);
        if (!blockId && bJson.data[0]) setBlockId(bJson.data[0].id);
      }
      if (mJson.success && mJson.data) {
        setHarvesters(mJson.data.harvesters);
        if (rows.length === 0 && mJson.data.harvesters[0]) {
          setRows([
            {
              harvesterId: mJson.data.harvesters[0].id,
              attendance: "HADIR",
              startTime: "07:00",
              endTime: "15:00",
              breakMinutes: "60",
              harvestedKg: "1350",
              looseFruitKg: "25",
            },
          ]);
        }
      }
    } catch {
      setError("Gagal memuat log jam kerja pemanen.");
    } finally {
      setLoading(false);
    }
  }, [blockId, rows.length]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function handleSaveBatch(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    const res = await fetch("/api/work-logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        workDate,
        blockId,
        entries: rows.map((r) => ({
          harvesterId: r.harvesterId,
          attendance: r.attendance,
          startTime: r.startTime,
          endTime: r.endTime,
          breakMinutes: Number(r.breakMinutes || 0),
          harvestedKg: Number(r.harvestedKg || 0),
          looseFruitKg: Number(r.looseFruitKg || 0),
        })),
      }),
    });
    const json = (await res.json()) as { success: boolean; error?: { message: string } };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal menyimpan log kerja.");
      return;
    }
    setNotice("Log jam kerja tim pemanen tersimpan dan dihitung otomatis di server.");
    await loadAll();
  }

  async function handleVerify(id: string) {
    const res = await fetch(`/api/work-logs/${id}`, { method: "PATCH" });
    if (res.ok) {
      setNotice("Log kerja berhasil diverifikasi.");
      await loadAll();
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Log Jam Kerja &amp; Produktivitas Pemanen
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Input absensi, jam kerja efektif, hasil panen, lebih basis, dan estimasi
          upah/premi ilustratif per tim pemanen.
        </p>
      </div>

      {error ? (
        <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      ) : null}
      {notice ? (
        <div className="rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm text-foreground">
          {notice}
        </div>
      ) : null}

      {canRecord ? (
        <Card>
          <CardHeader>
            <CardTitle>Input Cepat Multi-Baris Satu Tim Pemanen</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveBatch} className="space-y-4">
              <div className="grid gap-3 md:grid-cols-3">
                <Input type="date" value={workDate} onChange={(e) => setWorkDate(e.target.value)} />
                <select value={blockId} onChange={(e) => setBlockId(e.target.value)} className="h-10 rounded-md border border-input bg-card px-3 text-sm">
                  {blocks.map((b) => <option key={b.id} value={b.id}>{b.code}</option>)}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const nextH = harvesters[rows.length % Math.max(1, harvesters.length)];
                    if (!nextH) return;
                    setRows((prev) => [
                      ...prev,
                      {
                        harvesterId: nextH.id,
                        attendance: "HADIR",
                        startTime: "07:00",
                        endTime: "15:00",
                        breakMinutes: "60",
                        harvestedKg: "1250",
                        looseFruitKg: "20",
                      },
                    ]);
                  }}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Tambah Baris Pemanen</span>
                </Button>
              </div>

              <div className="space-y-2">
                {rows.map((row, idx) => (
                  <div key={idx} className="grid gap-2 md:grid-cols-6">
                    <select
                      value={row.harvesterId}
                      onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, harvesterId: e.target.value } : r)))}
                      className="h-10 rounded-md border border-input bg-card px-2 text-xs"
                    >
                      {harvesters.map((h) => <option key={h.id} value={h.id}>{h.employeeCode} — {h.name}</option>)}
                    </select>
                    <select
                      value={row.attendance}
                      onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, attendance: e.target.value as BatchRow["attendance"] } : r)))}
                      className="h-10 rounded-md border border-input bg-card px-2 text-xs"
                    >
                      <option value="HADIR">HADIR</option>
                      <option value="IZIN">IZIN</option>
                      <option value="SAKIT">SAKIT</option>
                      <option value="ALPA">ALPA</option>
                    </select>
                    <Input type="time" value={row.startTime} onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, startTime: e.target.value } : r)))} />
                    <Input type="time" value={row.endTime} onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, endTime: e.target.value } : r)))} />
                    <Input type="number" placeholder="Panen (kg)" value={row.harvestedKg} onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, harvestedKg: e.target.value } : r)))} />
                    <Input type="number" placeholder="Brondolan (kg)" value={row.looseFruitKg} onChange={(e) => setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, looseFruitKg: e.target.value } : r)))} />
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button type="submit">
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan Log Tim</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-3 text-center font-medium">Tanggal</th>
              <th className="px-3 py-3 text-center font-medium">Blok</th>
              <th className="px-3 py-3 text-center font-medium">Pemanen</th>
              <th className="px-3 py-3 text-center font-medium">Absensi</th>
              <th className="px-3 py-3 text-center font-medium">Jam Efektif</th>
              <th className="px-3 py-3 text-center font-medium">Panen / Lebih Basis</th>
              <th className="px-3 py-3 text-center font-medium">Kg / Jam</th>
              <th className="px-3 py-3 text-center font-medium">Estimasi Upah</th>
              <th className="px-3 py-3 text-center font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={9} className="px-4 py-6 text-center text-muted-foreground">Memuat log jam kerja...</td></tr>
            ) : logs.map((row) => {
              const kgPerHour = row.effectiveHours > 0 ? row.harvestedKg / row.effectiveHours : 0;
              return (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-3 py-3 text-center text-xs tabular-nums">{row.workDate.slice(0, 10)}</td>
                  <td className="px-3 py-3 text-center font-medium">{row.block.code}</td>
                  <td className="px-3 py-3 text-center">{row.harvester.name}</td>
                  <td className="px-3 py-3 text-center">
                    <Badge variant={row.attendance === "HADIR" ? "secondary" : "outline"}>{row.attendance}</Badge>
                  </td>
                  <td className="px-3 py-3 text-center tabular-nums">{row.effectiveHours.toFixed(1)} jam</td>
                  <td className="px-3 py-3 text-center tabular-nums">
                    {row.harvestedKg.toFixed(0)} kg (+{row.excessBasisKg.toFixed(0)})
                  </td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums">{kgPerHour.toFixed(1)}</td>
                  <td className="px-3 py-3 text-center tabular-nums">
                    Rp {Math.round(row.estimatedWageIdr).toLocaleString("id-ID")}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {row.isVerified ? (
                      <Badge variant="secondary">Terverifikasi</Badge>
                    ) : canVerify ? (
                      <IconActionButton
                        label={`Verifikasi log ${row.harvester.name}`}
                        tone="primary"
                        onClick={() => void handleVerify(row.id)}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </IconActionButton>
                    ) : (
                      <Badge variant="outline">Menunggu</Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
