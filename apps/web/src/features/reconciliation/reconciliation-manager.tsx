"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";
import { Input } from "@/components/ui/input";

type ReconciliationData = {
  period: string;
  year: number;
  month: number;
  blockSummaries: Array<{
    blockId: string;
    blockCode: string;
    blockName: string;
    ticketCount: number;
    alreadyReconciled: boolean;
    tbsTon: number;
    totalBunches: number;
    avgBjrKg: number | null;
    totalHk: number;
    avgActiveHarvesters: number;
    existingProductionTon: number | null;
  }>;
  restanOver24h: Array<{
    id: string;
    ticketNumber: string;
    ticketDate: string;
    restanKg: number;
    block: { code: string; name: string };
    truck: { plateNumber: string };
  }>;
  millQueue: {
    avgWaitMinutes: number;
    recentTrips: Array<{
      id: string;
      ticketNumber: string;
      millWaitMinutes: number | null;
      block: { code: string };
      truck: { plateNumber: string; driverName: string };
    }>;
  };
};

type ReconciliationManagerProps = {
  canCommit: boolean;
};

export function ReconciliationManager({ canCommit }: ReconciliationManagerProps) {
  const now = new Date();
  const [year, setYear] = useState(String(now.getFullYear()));
  const [month, setMonth] = useState(String(now.getMonth() + 1));
  const [data, setData] = useState<ReconciliationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [committing, setCommitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadPreview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/reconciliation?year=${year}&month=${month}`);
      const json = (await res.json()) as {
        success: boolean;
        data?: ReconciliationData;
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat pratinjau rekonsiliasi.");
        return;
      }
      setData(json.data);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    void loadPreview();
  }, [loadPreview]);

  async function handleCommit() {
    setCommitting(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/reconciliation/commit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ year: Number(year), month: Number(month) }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: { committedBlocks: number; period: string };
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal commit rekonsiliasi bulanan.");
        return;
      }
      setNotice(
        `Rekonsiliasi atomik selesai: ${json.data?.committedBlocks ?? 0} blok berhasil di-upsert ke ProductionRecord (${json.data?.period}).`,
      );
      await loadPreview();
    } finally {
      setCommitting(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Rekonsiliasi Bulanan, Restan &amp; Antre PKS
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pantau restan TBS &gt;24 jam, durasi antre truk di PKS, dan commit
            agregasi tiket TERVERIFIKASI ke ProductionRecord secara atomik.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Input type="number" className="h-9 w-24" value={year} onChange={(e) => setYear(e.target.value)} />
          <Input type="number" min="1" max="12" className="h-9 w-20" value={month} onChange={(e) => setMonth(e.target.value)} />
          <IconActionButton label="Muat ulang pratinjau" onClick={() => void loadPreview()}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </IconActionButton>
          {canCommit ? (
            <Button type="button" disabled={committing} onClick={() => void handleCommit()}>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{committing ? "Memproses..." : "Commit ke Produksi Bulanan"}</span>
            </Button>
          ) : null}
        </div>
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

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Restan TBS &gt;24 Jam</CardDescription>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <AlertTriangle className="h-5 w-5 text-destructive" aria-hidden="true" />
              <span>{data?.restanOver24h.length ?? 0} tiket</span>
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Rata-rata Waktu Tunggu PKS</CardDescription>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{data?.millQueue.avgWaitMinutes ?? 0} menit</span>
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Blok Siap Rekonsiliasi ({data?.period ?? "-"})</CardDescription>
            <CardTitle className="text-2xl">
              {data?.blockSummaries.length ?? 0} blok
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pratinjau Agregasi Tiket TERVERIFIKASI → ProductionRecord</CardTitle>
          <CardDescription>
            Agregasi dihitung dari SUM(nettoKg)/1000, rata-rata BJR, dan total HK
            pemanen periode {data?.period}.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-center text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-center font-medium">Blok</th>
                  <th className="px-4 py-3 text-center font-medium">Tiket Valid</th>
                  <th className="px-4 py-3 text-center font-medium">Total TBS (ton)</th>
                  <th className="px-4 py-3 text-center font-medium">Rata-rata BJR</th>
                  <th className="px-4 py-3 text-center font-medium">Total HK</th>
                  <th className="px-4 py-3 text-center font-medium">Tercatat Sebelumnya</th>
                  <th className="px-4 py-3 text-center font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  <tr><td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">Memuat pratinjau...</td></tr>
                ) : (data?.blockSummaries.length ?? 0) === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">Belum ada tiket TERVERIFIKASI pada periode ini.</td></tr>
                ) : (
                  data!.blockSummaries.map((row) => (
                    <tr key={row.blockId} className="hover:bg-muted/20">
                      <td className="px-4 py-3 text-center font-semibold">{row.blockCode}</td>
                      <td className="px-4 py-3 text-center tabular-nums">{row.ticketCount}</td>
                      <td className="px-4 py-3 text-center font-semibold tabular-nums">{row.tbsTon.toFixed(2)}</td>
                      <td className="px-4 py-3 text-center tabular-nums">{row.avgBjrKg ? `${row.avgBjrKg.toFixed(2)} kg` : "-"}</td>
                      <td className="px-4 py-3 text-center tabular-nums">{row.totalHk} HK</td>
                      <td className="px-4 py-3 text-center tabular-nums">
                        {row.existingProductionTon !== null ? `${row.existingProductionTon.toFixed(2)} t` : "Baru"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Badge variant={row.alreadyReconciled ? "secondary" : "outline"}>
                          {row.alreadyReconciled ? "Terekonsiliasi" : "Siap Commit"}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Restan TBS &gt;24 Jam</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-center text-sm">
              <thead className="border-y border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-center font-medium">Tiket</th>
                  <th className="px-4 py-3 text-center font-medium">Blok</th>
                  <th className="px-4 py-3 text-center font-medium">Truk</th>
                  <th className="px-4 py-3 text-center font-medium">Tanggal</th>
                  <th className="px-4 py-3 text-center font-medium">Restan (kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(data?.restanOver24h.length ?? 0) === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">Tidak ada restan TBS &gt;24 jam.</td></tr>
                ) : (
                  data!.restanOver24h.map((row) => (
                    <tr key={row.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3 text-center font-medium">{row.ticketNumber}</td>
                      <td className="px-4 py-3 text-center">{row.block.code}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{row.truck.plateNumber}</td>
                      <td className="px-4 py-3 text-center text-xs">{row.ticketDate.slice(0, 10)}</td>
                      <td className="px-4 py-3 text-center font-semibold text-destructive tabular-nums">
                        {row.restanKg.toFixed(0)} kg
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
