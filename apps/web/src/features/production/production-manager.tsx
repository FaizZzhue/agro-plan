"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, FileUp, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ProductionRow = {
  id: string;
  year: number;
  month: number;
  harvestAreaHa: number;
  tbsTon: number;
  rainfallMm: number | null;
  sourceType: "MANUAL" | "CSV";
  block: { code: string; name: string; afdeling: string };
  anomalyFlag: {
    severity: "LOW" | "MEDIUM" | "HIGH";
    status: "OPEN" | "CONFIRMED_VALID" | "REJECTED";
  } | null;
};

type ImportSummary = {
  savedCount: number;
  rejectedCount: number;
  rejectedRows: Array<{ lineNumber: number; blockCode: string; reason: string }>;
  detectedExtraColumns: string[];
  anomalyScan: {
    status: "COMPLETED" | "INSUFFICIENT_DATA" | "PENDING_ML_UNAVAILABLE";
    flaggedCount: number;
    message: string;
  };
};

type ProductionManagerProps = {
  canWrite: boolean;
};

export function ProductionManager({ canWrite }: ProductionManagerProps) {
  const [records, setRecords] = useState<ProductionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"manual" | "csv">("manual");

  // Manual form state
  const [blockCode, setBlockCode] = useState("AFD1-B01");
  const [year, setYear] = useState("2025");
  const [month, setMonth] = useState("10");
  const [harvestAreaHa, setHarvestAreaHa] = useState("42.50");
  const [tbsTon, setTbsTon] = useState("86.40");
  const [rainfallMm, setRainfallMm] = useState("215");
  const [fertilizerKg, setFertilizerKg] = useState("4200");
  const [submitting, setSubmitting] = useState(false);

  // CSV upload state
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvPreviewLines, setCsvPreviewLines] = useState<string[]>([]);
  const [importSummary, setImportSummary] = useState<ImportSummary | null>(null);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/production");
      const json = (await res.json()) as {
        success: boolean;
        data?: ProductionRow[];
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal memuat catatan produksi.");
        return;
      }
      setRecords(json.data ?? []);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  async function handleManualSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/production", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blockCode,
          year: Number(year),
          month: Number(month),
          harvestAreaHa: Number(harvestAreaHa),
          tbsTon: Number(tbsTon),
          rainfallMm: rainfallMm ? Number(rainfallMm) : null,
          fertilizerKg: fertilizerKg ? Number(fertilizerKg) : null,
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: { anomalyScan: { message: string } };
        error?: { message: string };
      };
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Gagal menyimpan catatan produksi.");
        return;
      }
      setNotice(
        `Catatan produksi tersimpan. ${json.data?.anomalyScan.message ?? ""}`,
      );
      await loadRecords();
    } catch {
      setError("Gagal terhubung ke server saat menyimpan data.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setCsvFile(selected);
    setImportSummary(null);
    if (!selected) {
      setCsvPreviewLines([]);
      return;
    }
    const text = await selected.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    setCsvPreviewLines(lines.slice(0, 6));
  }

  async function handleCsvUpload(event: React.FormEvent) {
    event.preventDefault();
    if (!csvFile) return;
    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const formData = new FormData();
      formData.append("file", csvFile);
      const res = await fetch("/api/production/import", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: ImportSummary;
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal mengimpor file CSV.");
        return;
      }
      setImportSummary(json.data);
      await loadRecords();
    } catch {
      setError("Gagal terhubung ke server saat mengunggah CSV.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Produksi Bulanan & Impor CSV
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Catat produksi TBS per blok secara manual atau unggah CSV fleksibel
            dengan deteksi anomali otomatis.
          </p>
        </div>

        <a
          href="/api/production/template"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Unduh Template CSV</span>
        </a>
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

      {canWrite ? (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant={activeTab === "manual" ? "default" : "outline"}
                onClick={() => setActiveTab("manual")}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Input Manual</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant={activeTab === "csv" ? "default" : "outline"}
                onClick={() => setActiveTab("csv")}
              >
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unggah CSV Fleksibel</span>
              </Button>
            </div>
            <CardDescription className="pt-2">
              Kolom tambahan di luar kolom inti CSV akan otomatis disimpan ke{" "}
              <code className="rounded bg-muted px-1">extraFeatures</code>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {activeTab === "manual" ? (
              <form
                onSubmit={handleManualSubmit}
                className="grid gap-4 md:grid-cols-4"
              >
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Kode Blok *
                  </label>
                  <Input
                    required
                    value={blockCode}
                    onChange={(e) => setBlockCode(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Tahun *
                  </label>
                  <Input
                    required
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Bulan (1-12) *
                  </label>
                  <Input
                    required
                    type="number"
                    min="1"
                    max="12"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Luas Panen (ha) *
                  </label>
                  <Input
                    required
                    type="number"
                    step="0.01"
                    value={harvestAreaHa}
                    onChange={(e) => setHarvestAreaHa(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Produksi TBS (ton) *
                  </label>
                  <Input
                    required
                    type="number"
                    step="0.01"
                    value={tbsTon}
                    onChange={(e) => setTbsTon(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Curah Hujan (mm)
                  </label>
                  <Input
                    type="number"
                    step="0.1"
                    value={rainfallMm}
                    onChange={(e) => setRainfallMm(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Pemupukan (kg)
                  </label>
                  <Input
                    type="number"
                    step="0.1"
                    value={fertilizerKg}
                    onChange={(e) => setFertilizerKg(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={submitting}
                  >
                    {submitting ? "Menyimpan..." : "Simpan Produksi"}
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCsvUpload} className="space-y-4">
                <Input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileSelect}
                />

                {csvPreviewLines.length > 0 ? (
                  <div className="rounded-md border border-border bg-muted/40 p-3">
                    <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                      Pratinjau 5 baris pertama:
                    </p>
                    <pre className="overflow-x-auto text-xs text-foreground">
                      {csvPreviewLines.join("\n")}
                    </pre>
                  </div>
                ) : null}

                <Button type="submit" disabled={!csvFile || submitting}>
                  {submitting
                    ? "Memproses & Memindai Anomali..."
                    : "Impor CSV Sekarang"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      ) : null}

      {importSummary ? (
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Impor CSV</CardTitle>
            <CardDescription>{importSummary.anomalyScan.message}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">
                Tersimpan: {importSummary.savedCount} baris
              </Badge>
              <Badge
                variant={
                  importSummary.rejectedCount > 0 ? "destructive" : "secondary"
                }
              >
                Ditolak: {importSummary.rejectedCount} baris
              </Badge>
              <Badge variant="outline">
                Scan Anomali: {importSummary.anomalyScan.status}
              </Badge>
            </div>

            {importSummary.detectedExtraColumns.length > 0 ? (
              <p className="text-xs text-muted-foreground">
                Kolom fleksibel (extraFeatures):{" "}
                {importSummary.detectedExtraColumns.join(", ")}
              </p>
            ) : null}

            {importSummary.rejectedRows.length > 0 ? (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3">
                <p className="mb-1 text-xs font-semibold text-destructive">
                  Detail Baris Ditolak:
                </p>
                <ul className="space-y-1 text-xs text-destructive">
                  {importSummary.rejectedRows.map((row) => (
                    <li key={`${row.lineNumber}-${row.blockCode}`}>
                      Baris {row.lineNumber} ({row.blockCode}): {row.reason}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-center text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-center font-medium">Blok</th>
              <th className="px-4 py-3 text-center font-medium">Periode</th>
              <th className="px-4 py-3 text-center font-medium">Luas (ha)</th>
              <th className="px-4 py-3 text-center font-medium">TBS (ton)</th>
              <th className="px-4 py-3 text-center font-medium">Ton/Ha</th>
              <th className="px-4 py-3 text-center font-medium">Sumber</th>
              <th className="px-4 py-3 text-center font-medium">Status Anomali</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Memuat data produksi...
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  Belum ada catatan produksi.
                </td>
              </tr>
            ) : (
              records.map((row) => (
                <tr key={row.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 text-center font-medium">
                    {row.block.code}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.year}-{String(row.month).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.harvestAreaHa.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {row.tbsTon.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center tabular-nums">
                    {(row.tbsTon / Math.max(row.harvestAreaHa, 0.01)).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant="outline">{row.sourceType}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.anomalyFlag ? (
                      <Badge
                        variant={
                          row.anomalyFlag.status === "OPEN"
                            ? "destructive"
                            : "secondary"
                        }
                      >
                        {row.anomalyFlag.severity} · {row.anomalyFlag.status}
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Normal
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
