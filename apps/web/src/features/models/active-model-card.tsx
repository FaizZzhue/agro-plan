"use client";

import { Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ModelRow } from "@/features/models/types";

export function ActiveModelCard({ model }: { model: ModelRow }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Model Aktif: {model.versionTag}</span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge>{model.algorithm}</Badge>
            {model.versionTag.includes("baseline") ? <Badge variant="outline">Simulasi Demo</Badge> : null}
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm tabular-nums sm:grid-cols-4">
        <div><p className="text-xs text-muted-foreground">R² (Akurasi Varian)</p><p className="text-lg font-semibold">{(model.r2 * 100).toFixed(2)}%</p></div>
        <div><p className="text-xs text-muted-foreground">RMSE</p><p className="text-lg font-semibold">{model.rmse.toFixed(3)} ton</p></div>
        <div><p className="text-xs text-muted-foreground">MAE</p><p className="text-lg font-semibold">{model.mae.toFixed(3)} ton</p></div>
        <div><p className="text-xs text-muted-foreground">MAPE</p><p className="text-lg font-semibold">{model.mape.toFixed(2)}%</p></div>
      </CardContent>
    </Card>
  );
}
