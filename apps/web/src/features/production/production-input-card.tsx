"use client";

import { useState } from "react";
import { FileUp, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEFAULT_MANUAL_FORM, type ImportSummary, type ManualProductionForm } from "@/features/production/types";

type ProductionInputCardProps = {
  submitting: boolean;
  importSummary: ImportSummary | null;
  onManualSubmit: (form: ManualProductionForm) => void;
  onCsvUpload: (file: File) => void;
};

export function ProductionInputCard({ submitting, importSummary, onManualSubmit, onCsvUpload }: ProductionInputCardProps) {
  const [activeTab, setActiveTab] = useState<"manual" | "csv">("manual");
  const [form, setForm] = useState<ManualProductionForm>(DEFAULT_MANUAL_FORM);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvPreviewLines, setCsvPreviewLines] = useState<string[]>([]);

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setCsvFile(selected);
    if (!selected) { setCsvPreviewLines([]); return; }
    const text = await selected.text();
    setCsvPreviewLines(text.split(/\r?\n/).filter((l) => l.trim().length > 0).slice(0, 6));
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Button type="button" size="sm" variant={activeTab === "manual" ? "default" : "outline"} onClick={() => setActiveTab("manual")}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" /><span>Input Manual</span>
            </Button>
            <Button type="button" size="sm" variant={activeTab === "csv" ? "default" : "outline"} onClick={() => setActiveTab("csv")}>
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" /><span>Unggah CSV Fleksibel</span>
            </Button>
          </div>
          <CardDescription className="pt-2">Kolom tambahan di luar kolom inti CSV akan otomatis disimpan ke <code className="rounded bg-muted px-1">extraFeatures</code>.</CardDescription>
        </CardHeader>
        <CardContent>
          {activeTab === "manual" ? (
            <form onSubmit={(e) => { e.preventDefault(); onManualSubmit(form); }} className="grid gap-4 md:grid-cols-4">
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Kode Blok *</label><Input required value={form.blockCode} onChange={(e) => setForm({ ...form, blockCode: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Tahun *</label><Input required type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Bulan (1-12) *</label><Input required type="number" min="1" max="12" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Luas Panen (ha) *</label><Input required type="number" step="0.01" value={form.harvestAreaHa} onChange={(e) => setForm({ ...form, harvestAreaHa: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Produksi TBS (ton) *</label><Input required type="number" step="0.01" value={form.tbsTon} onChange={(e) => setForm({ ...form, tbsTon: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Curah Hujan (mm)</label><Input type="number" step="0.1" value={form.rainfallMm} onChange={(e) => setForm({ ...form, rainfallMm: e.target.value })} /></div>
              <div className="space-y-1"><label className="text-xs font-medium text-muted-foreground">Pemupukan (kg)</label><Input type="number" step="0.1" value={form.fertilizerKg} onChange={(e) => setForm({ ...form, fertilizerKg: e.target.value })} /></div>
              <div className="flex items-end"><Button type="submit" className="w-full" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan Produksi"}</Button></div>
            </form>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (csvFile) onCsvUpload(csvFile); }} className="space-y-4">
              <Input type="file" accept=".csv,text/csv" onChange={(e) => void handleFileSelect(e)} />
              {csvPreviewLines.length > 0 ? (
                <div className="rounded-md border border-border bg-muted/40 p-3">
                  <p className="mb-1.5 text-xs font-medium text-muted-foreground">Pratinjau 5 baris pertama:</p>
                  <pre className="overflow-x-auto text-xs text-foreground">{csvPreviewLines.join("\n")}</pre>
                </div>
              ) : null}
              <Button type="submit" disabled={!csvFile || submitting}>{submitting ? "Memproses & Memindai Anomali..." : "Impor CSV Sekarang"}</Button>
            </form>
          )}
        </CardContent>
      </Card>

      {importSummary ? (
        <Card>
          <CardHeader><CardTitle>Ringkasan Impor CSV</CardTitle><CardDescription>{importSummary.anomalyScan.message}</CardDescription></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Tersimpan: {importSummary.savedCount} baris</Badge>
              <Badge variant={importSummary.rejectedCount > 0 ? "destructive" : "secondary"}>Ditolak: {importSummary.rejectedCount} baris</Badge>
              <Badge variant="outline">Scan Anomali: {importSummary.anomalyScan.status}</Badge>
            </div>
            {importSummary.detectedExtraColumns.length > 0 ? <p className="text-xs text-muted-foreground">Kolom fleksibel (extraFeatures): {importSummary.detectedExtraColumns.join(", ")}</p> : null}
            {importSummary.rejectedRows.length > 0 ? (
              <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3">
                <p className="mb-1 text-xs font-semibold text-destructive">Detail Baris Ditolak:</p>
                <ul className="space-y-1 text-xs text-destructive">
                  {importSummary.rejectedRows.map((row) => <li key={`${row.lineNumber}-${row.blockCode}`}>Baris {row.lineNumber} ({row.blockCode}): {row.reason}</li>)}
                </ul>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </>
  );
}
