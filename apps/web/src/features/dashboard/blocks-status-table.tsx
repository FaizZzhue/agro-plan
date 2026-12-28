"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TableStateRow } from "@/components/ui/feature-shell";
import { Input } from "@/components/ui/input";
import type { MapBlockFeature } from "@/server/services/map.service";

export function BlocksStatusTable({ blocks }: { blocks: readonly MapBlockFeature[] }) {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return blocks;
    return blocks.filter((b) => b.code.toLowerCase().includes(q) || b.name.toLowerCase().includes(q) || b.afdeling.toLowerCase().includes(q));
  }, [blocks, search]);

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <CardTitle>Daftar Blok &amp; Status Produksi</CardTitle>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari kode blok atau afdeling..." className="h-9 rounded-xl pl-8 text-xs" />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm">
            <thead className="border-y border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-center font-medium">Blok</th>
                <th className="px-5 py-3 text-center font-medium">Afdeling</th>
                <th className="px-5 py-3 text-center font-medium">Jenis Tanah</th>
                <th className="px-5 py-3 text-center font-medium">Luas (ha)</th>
                <th className="px-5 py-3 text-center font-medium">Produktivitas (t/ha)</th>
                <th className="px-5 py-3 text-center font-medium">Prediksi TBS</th>
                <th className="px-5 py-3 text-center font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <TableStateRow colSpan={7} message="Tidak ada blok yang cocok dengan pencarian." />
              ) : (
                filtered.map((block) => (
                  <tr key={block.id} className="hover:bg-muted/20">
                    <td className="px-5 py-3 text-center font-semibold text-foreground">{block.code}</td>
                    <td className="px-5 py-3 text-center text-muted-foreground">{block.afdeling}</td>
                    <td className="px-5 py-3 text-center text-muted-foreground">{block.soilType ?? "-"}</td>
                    <td className="px-5 py-3 text-center tabular-nums">{block.areaHa.toFixed(2)}</td>
                    <td className="px-5 py-3 text-center font-medium tabular-nums">{block.avgYieldPerHa.toFixed(2)}</td>
                    <td className="px-5 py-3 text-center tabular-nums">{block.predictedTbsTon !== null ? `${block.predictedTbsTon.toFixed(1)} t` : "-"}</td>
                    <td className="px-5 py-3 text-center">
                      {block.openAnomalyCount > 0 ? <Badge variant="destructive">{block.openAnomalyCount} Anomali</Badge> : block.belowEstateAverage ? <Badge variant="outline">Perlu Telaah</Badge> : <Badge variant="secondary">Optimal</Badge>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
