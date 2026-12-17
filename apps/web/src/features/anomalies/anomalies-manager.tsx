"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ScanSearch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type AnomalyFlagRow = {
  id: string;
  anomalyScore: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  status: "OPEN" | "CONFIRMED_VALID" | "REJECTED";
  reasonSummary: string;
  reviewNote: string | null;
  productionRecord: {
    id: string;
    year: number;
    month: number;
    harvestAreaHa: number;
    tbsTon: number;
    block: { code: string; name: string; afdeling: string };
  };
  reviewedBy: { name: string; role: string } | null;
};

type AnomaliesManagerProps = {
  canReview: boolean;
};

export function AnomaliesManager({ canReview }: AnomaliesManagerProps) {
  const [flags, setFlags] = useState<AnomalyFlagRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [corrections, setCorrections] = useState<Record<string, string>>({});

  const loadAnomalies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (statusFilter !== "ALL") qs.set("status", statusFilter);
      const res = await fetch(`/api/anomalies?${qs.toString()}`);
      const json = (await res.json()) as {
        success: boolean;
        data?: AnomalyFlagRow[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat daftar anomali.");
        return;
      }
      setFlags(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    void loadAnomalies();
  }, [loadAnomalies]);

  async function handleRunScan() {
    setScanning(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/anomalies/detect", { method: "POST" });
      const json = (await res.json()) as {
        success: boolean;
        data?: { message: string };
        error?: { message: string };
      };
      if (!res.ok) {
        setError(
          json.data?.message ??
            json.error?.message ??
            "Layanan ML tidak tersedia saat ini.",
        );
        return;
      }
      setNotice(json.data?.message ?? "Pemindaian anomali selesai.");
      await loadAnomalies();
    } catch {
      setError("Gagal memicu pemindaian anomali.");
    } finally {
      setScanning(false);
    }
  }

  async function handleReview(
    flagId: string,
    nextStatus: "CONFIRMED_VALID" | "REJECTED",
  ) {
    setError(null);
    setNotice(null);
    const correctedRaw = corrections[flagId]?.trim();
    const res = await fetch(`/api/anomalies/${flagId}/review`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: nextStatus,
        reviewNote: notes[flagId]?.trim() || undefined,
        ...(correctedRaw ? { correctedTbsTon: Number(correctedRaw) } : {}),
      }),
    });
    const json = (await res.json()) as {
      success: boolean;
      error?: { message: string };
    };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal menyimpan hasil tinjauan.");
      return;
    }
    setNotice(`Status anomali diperbarui menjadi ${nextStatus}.`);
    await loadAnomalies();
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Tinjauan Anomali Produksi
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Catatan mencurigakan dari Isolation Forest ditandai untuk ditinjau
            manusia tanpa menghapus data secara otomatis.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canReview ? (
            <Button
              type="button"
              disabled={scanning}
              onClick={() => void handleRunScan()}
            >
              <ScanSearch className="h-4 w-4" aria-hidden="true" />
              <span>{scanning ? "Memindai..." : "Pindai Anomali"}</span>
            </Button>
          ) : null}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadAnomalies()}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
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

      <div className="flex flex-wrap gap-2">
        {(["ALL", "OPEN", "CONFIRMED_VALID", "REJECTED"] as const).map(
          (status) => (
            <Button
              key={status}
              type="button"
              size="sm"
              variant={statusFilter === status ? "default" : "outline"}
              onClick={() => setStatusFilter(status)}
            >
              {status === "ALL" ? "Semua" : status}
            </Button>
          ),
        )}
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat daftar anomali...</p>
      ) : flags.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            Tidak ada flag anomali untuk filter saat ini.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {flags.map((flag) => {
            const rec = flag.productionRecord;
            const yieldPerHa = rec.tbsTon / Math.max(rec.harvestAreaHa, 0.01);

            return (
              <Card key={flag.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-base">
                      {rec.block.code} · {rec.year}-
                      {String(rec.month).padStart(2, "0")}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          flag.severity === "HIGH" ? "destructive" : "secondary"
                        }
                      >
                        {flag.severity}
                      </Badge>
                      <Badge variant="outline">{flag.status}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="text-foreground">{flag.reasonSummary}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span>TBS: {rec.tbsTon.toFixed(2)} ton</span>
                    <span>Luas: {rec.harvestAreaHa.toFixed(2)} ha</span>
                    <span>Produktivitas: {yieldPerHa.toFixed(2)} ton/ha</span>
                    <span>Skor ML: {flag.anomalyScore.toFixed(4)}</span>
                  </div>

                  {flag.reviewedBy ? (
                    <p className="text-xs text-muted-foreground">
                      Ditinjau oleh {flag.reviewedBy.name} ({flag.reviewedBy.role})
                      {flag.reviewNote ? ` — "${flag.reviewNote}"` : ""}
                    </p>
                  ) : null}

                  {canReview ? (
                    <div className="grid gap-2 border-t border-border pt-3 md:grid-cols-4">
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Koreksi TBS ton (opsional)"
                        value={corrections[flag.id] ?? ""}
                        onChange={(e) =>
                          setCorrections({
                            ...corrections,
                            [flag.id]: e.target.value,
                          })
                        }
                      />
                      <Input
                        placeholder="Catatan tinjauan (opsional)"
                        value={notes[flag.id] ?? ""}
                        onChange={(e) =>
                          setNotes({ ...notes, [flag.id]: e.target.value })
                        }
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          void handleReview(flag.id, "CONFIRMED_VALID")
                        }
                      >
                        Tandai Valid
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => void handleReview(flag.id, "REJECTED")}
                      >
                        Tolak (Kecualikan Training)
                      </Button>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
