"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Plus, Scale, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type WeighTicketRow = {
  id: string;
  ticketNumber: string;
  spbNumber: string | null;
  ticketDate: string;
  brutoKg: number;
  taraKg: number | null;
  refaksiPct: number;
  nettoKg: number | null;
  bunchCount: number;
  bjrKg: number | null;
  tphEstimateKg: number | null;
  variancePct: number | null;
  restanKg: number;
  status: "MENUNGGU_TARA" | "PERLU_VERIFIKASI" | "TERVERIFIKASI" | "DITOLAK";
  verificationNote: string | null;
  block: { code: string; name: string };
  truck: { plateNumber: string; driverName: string; standardTareKg: number };
};

type OptionItem = { id: string; label: string };

type WeighbridgeManagerProps = {
  canRecord: boolean;
  canVerify: boolean;
};

export function WeighbridgeManager({
  canRecord,
  canVerify,
}: WeighbridgeManagerProps) {
  const [tickets, setTickets] = useState<WeighTicketRow[]>([]);
  const [blocks, setBlocks] = useState<OptionItem[]>([]);
  const [trucks, setTrucks] = useState<OptionItem[]>([]);
  const [stage1, setStage1] = useState({
    ticketNumber: `WB-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`,
    spbNumber: "",
    blockId: "",
    truckId: "",
    brutoKg: "11000",
    bunchCount: "460",
    tphEstimateKg: "7500",
    restanKg: "0",
  });
  const [taraTarget, setTaraTarget] = useState<WeighTicketRow | null>(null);
  const [taraKg, setTaraKg] = useState("3450");
  const [refaksiPct, setRefaksiPct] = useState("2");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [tRes, bRes, mRes] = await Promise.all([
        fetch("/api/weighbridge"),
        fetch("/api/blocks"),
        fetch("/api/master-ops"),
      ]);
      const tJson = (await tRes.json()) as { success: boolean; data?: WeighTicketRow[] };
      const bJson = (await bRes.json()) as { success: boolean; data?: Array<{ id: string; code: string; name: string }> };
      const mJson = (await mRes.json()) as { success: boolean; data?: { trucks: Array<{ id: string; plateNumber: string; driverName: string }> } };

      if (tJson.success && tJson.data) setTickets(tJson.data);
      if (bJson.success && bJson.data) {
        const opts = bJson.data.map((b) => ({ id: b.id, label: `${b.code} — ${b.name}` }));
        setBlocks(opts);
        if (!stage1.blockId && opts[0]) {
          setStage1((prev) => ({ ...prev, blockId: opts[0]!.id }));
        }
      }
      if (mJson.success && mJson.data) {
        const tOpts = mJson.data.trucks.map((t) => ({ id: t.id, label: `${t.plateNumber} (${t.driverName})` }));
        setTrucks(tOpts);
        if (!stage1.truckId && tOpts[0]) {
          setStage1((prev) => ({ ...prev, truckId: tOpts[0]!.id }));
        }
      }
    } catch {
      setError("Gagal memuat data jembatan timbang.");
    } finally {
      setLoading(false);
    }
  }, [stage1.blockId, stage1.truckId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleCreateStage1(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    const res = await fetch("/api/weighbridge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...stage1,
        brutoKg: Number(stage1.brutoKg),
        bunchCount: Number(stage1.bunchCount),
        tphEstimateKg: stage1.tphEstimateKg ? Number(stage1.tphEstimateKg) : null,
        restanKg: Number(stage1.restanKg || 0),
      }),
    });
    const json = (await res.json()) as { success: boolean; error?: { message: string } };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal membuat tiket timbang.");
      return;
    }
    setNotice("Tiket Timbang 1 (Bruto) tersimpan dengan status MENUNGGU_TARA.");
    setStage1((prev) => ({
      ...prev,
      ticketNumber: `WB-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`,
    }));
    await loadData();
  }

  async function handleCompleteStage2(event: React.FormEvent) {
    event.preventDefault();
    if (!taraTarget) return;
    setError(null);
    setNotice(null);
    const res = await fetch(`/api/weighbridge/${taraTarget.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "COMPLETE_TARA",
        taraKg: Number(taraKg),
        refaksiPct: Number(refaksiPct),
      }),
    });
    const json = (await res.json()) as {
      success: boolean;
      data?: { alertReasons: string[] };
      error?: { message: string };
    };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal menyelesaikan Timbang 2 (Tara).");
      return;
    }
    const alerts = json.data?.alertReasons ?? [];
    setNotice(
      alerts.length > 0
        ? `Timbang 2 selesai — PERLU_VERIFIKASI: ${alerts.join(" ")}`
        : "Timbang 2 selesai — tiket otomatis TERVERIFIKASI.",
    );
    setTaraTarget(null);
    await loadData();
  }

  async function handleVerify(id: string, status: "TERVERIFIKASI" | "DITOLAK") {
    setError(null);
    setNotice(null);
    const res = await fetch(`/api/weighbridge/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "VERIFY", status }),
    });
    if (res.ok) {
      setNotice(`Tiket diperbarui menjadi ${status}.`);
      await loadData();
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Jembatan Timbang &amp; SPB (2 Tahap)
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Alur Timbang 1 (Bruto) → Timbang 2 (Tara &amp; Refaksi) dengan deteksi
          otomatis selisih taksasi TPH &amp; deviasi tara truk di sisi server.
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
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Input Timbang 1 (Bruto &amp; SPB)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateStage1} className="grid gap-3 md:grid-cols-4">
              <Input required placeholder="No. Tiket" value={stage1.ticketNumber} onChange={(e) => setStage1({ ...stage1, ticketNumber: e.target.value })} />
              <Input placeholder="No. SPB" value={stage1.spbNumber} onChange={(e) => setStage1({ ...stage1, spbNumber: e.target.value })} />
              <select value={stage1.blockId} onChange={(e) => setStage1({ ...stage1, blockId: e.target.value })} className="h-10 rounded-md border border-input bg-card px-3 text-sm">
                {blocks.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
              </select>
              <select value={stage1.truckId} onChange={(e) => setStage1({ ...stage1, truckId: e.target.value })} className="h-10 rounded-md border border-input bg-card px-3 text-sm">
                {trucks.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
              <Input required type="number" placeholder="Bruto (kg)" value={stage1.brutoKg} onChange={(e) => setStage1({ ...stage1, brutoKg: e.target.value })} />
              <Input required type="number" placeholder="Jumlah Janjang" value={stage1.bunchCount} onChange={(e) => setStage1({ ...stage1, bunchCount: e.target.value })} />
              <Input type="number" placeholder="Taksasi TPH (kg)" value={stage1.tphEstimateKg} onChange={(e) => setStage1({ ...stage1, tphEstimateKg: e.target.value })} />
              <Button type="submit">Simpan Timbang 1</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {taraTarget ? (
        <Card>
          <CardHeader>
            <CardTitle>
              Selesaikan Timbang 2 (Tara &amp; Sortasi) — {taraTarget.ticketNumber}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCompleteStage2} className="grid gap-3 md:grid-cols-4">
              <Input required type="number" placeholder="Tara (kg)" value={taraKg} onChange={(e) => setTaraKg(e.target.value)} />
              <Input required type="number" step="0.5" placeholder="Refaksi (%)" value={refaksiPct} onChange={(e) => setRefaksiPct(e.target.value)} />
              <Button type="submit">Hitung Netto &amp; Simpan</Button>
              <Button type="button" variant="outline" onClick={() => setTaraTarget(null)}>Batal</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-3 text-center font-medium">Tiket / SPB</th>
              <th className="px-3 py-3 text-center font-medium">Blok / Truk</th>
              <th className="px-3 py-3 text-center font-medium">Bruto / Tara (kg)</th>
              <th className="px-3 py-3 text-center font-medium">Netto (kg)</th>
              <th className="px-3 py-3 text-center font-medium">BJR (kg)</th>
              <th className="px-3 py-3 text-center font-medium">Selisih TPH</th>
              <th className="px-3 py-3 text-center font-medium">Status</th>
              <th className="px-3 py-3 text-center font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-6 text-center text-muted-foreground">Memuat tiket timbangan...</td></tr>
            ) : tickets.map((row) => (
              <tr key={row.id} className="hover:bg-muted/20">
                <td className="px-3 py-3 text-center">
                  <div className="font-medium">{row.ticketNumber}</div>
                  <div className="text-[11px] text-muted-foreground">{row.spbNumber ?? "-"}</div>
                </td>
                <td className="px-3 py-3 text-center">
                  <div className="font-medium">{row.block.code}</div>
                  <div className="text-[11px] text-muted-foreground">{row.truck.plateNumber}</div>
                </td>
                <td className="px-3 py-3 text-center tabular-nums">
                  {row.brutoKg.toFixed(0)} / {row.taraKg ? row.taraKg.toFixed(0) : "-"}
                </td>
                <td className="px-3 py-3 text-center font-semibold tabular-nums">
                  {row.nettoKg ? row.nettoKg.toFixed(0) : "-"}
                </td>
                <td className="px-3 py-3 text-center tabular-nums">
                  {row.bjrKg ? row.bjrKg.toFixed(2) : "-"}
                </td>
                <td className="px-3 py-3 text-center tabular-nums">
                  {row.variancePct !== null ? `${row.variancePct >= 0 ? "+" : ""}${row.variancePct.toFixed(1)}%` : "-"}
                </td>
                <td className="px-3 py-3 text-center">
                  <Badge
                    variant={
                      row.status === "TERVERIFIKASI"
                        ? "secondary"
                        : row.status === "PERLU_VERIFIKASI" || row.status === "DITOLAK"
                          ? "destructive"
                          : "outline"
                    }
                  >
                    {row.status}
                  </Badge>
                </td>
                <td className="px-3 py-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1.5">
                    {canRecord && row.status === "MENUNGGU_TARA" ? (
                      <IconActionButton
                        label={`Isi Tara tiket ${row.ticketNumber}`}
                        tone="primary"
                        onClick={() => {
                          setTaraTarget(row);
                          setTaraKg(String(row.truck.standardTareKg));
                        }}
                      >
                        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                      </IconActionButton>
                    ) : null}
                    {canVerify && row.status === "PERLU_VERIFIKASI" ? (
                      <>
                        <IconActionButton
                          label={`Verifikasi tiket ${row.ticketNumber}`}
                          tone="primary"
                          onClick={() => void handleVerify(row.id, "TERVERIFIKASI")}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </IconActionButton>
                        <IconActionButton
                          label={`Tolak tiket ${row.ticketNumber}`}
                          tone="danger"
                          onClick={() => void handleVerify(row.id, "DITOLAK")}
                        >
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        </IconActionButton>
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
