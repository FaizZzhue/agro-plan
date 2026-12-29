"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { AnomalyFlagRow } from "@/features/anomalies/types";

type AnomalyCardProps = {
  flag: AnomalyFlagRow;
  canReview: boolean;
  onReview: (flagId: string, status: "CONFIRMED_VALID" | "REJECTED", note: string, correctedTbs: string) => void;
};

export function AnomalyCard({ flag, canReview, onReview }: AnomalyCardProps) {
  const [note, setNote] = useState("");
  const [correction, setCorrection] = useState("");
  const rec = flag.productionRecord;
  const yieldPerHa = rec.tbsTon / Math.max(rec.harvestAreaHa, 0.01);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">{rec.block.code} · {rec.year}-{String(rec.month).padStart(2, "0")}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={flag.severity === "HIGH" ? "destructive" : "secondary"}>{flag.severity}</Badge>
            <Badge variant="outline">{flag.status}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="text-foreground">{flag.reasonSummary}</p>
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground tabular-nums">
          <span>TBS: {rec.tbsTon.toFixed(2)} ton</span>
          <span>Luas: {rec.harvestAreaHa.toFixed(2)} ha</span>
          <span>Produktivitas: {yieldPerHa.toFixed(2)} ton/ha</span>
          <span>Skor ML: {flag.anomalyScore.toFixed(4)}</span>
        </div>
        {flag.reviewedBy ? (
          <p className="text-xs text-muted-foreground">
            Ditinjau oleh {flag.reviewedBy.name} ({flag.reviewedBy.role}){flag.reviewNote ? ` — "${flag.reviewNote}"` : ""}
          </p>
        ) : null}
        {canReview ? (
          <div className="grid gap-2 border-t border-border pt-3 md:grid-cols-4">
            <Input type="number" step="0.01" placeholder="Koreksi TBS ton (opsional)" value={correction} onChange={(e) => setCorrection(e.target.value)} />
            <Input placeholder="Catatan tinjauan (opsional)" value={note} onChange={(e) => setNote(e.target.value)} />
            <Button type="button" variant="outline" onClick={() => onReview(flag.id, "CONFIRMED_VALID", note, correction)}>Tandai Valid</Button>
            <Button type="button" variant="destructive" onClick={() => onReview(flag.id, "REJECTED", note, correction)}>Tolak (Kecualikan Training)</Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
