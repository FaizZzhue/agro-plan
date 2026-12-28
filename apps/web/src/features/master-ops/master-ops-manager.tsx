"use client";

import { useCallback, useEffect, useState } from "react";
import { Coins, Power, PowerOff, Save, Truck, Users } from "lucide-react";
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

type HarvesterRow = {
  id: string;
  employeeCode: string;
  name: string;
  afdeling: string;
  phone: string | null;
  isActive: boolean;
};

type TruckRow = {
  id: string;
  plateNumber: string;
  driverName: string;
  capacityTon: number;
  standardTareKg: number;
  isActive: boolean;
};

type TariffRow = {
  id: string;
  name: string;
  dailyBasisKg: number;
  baseDailyWageIdr: number;
  excessBonusPerKgIdr: number;
  looseFruitBonusPerKgIdr: number;
  varianceAlertPct: number;
  tareDeviationAlertKg: number;
  isActive: boolean;
};

type MasterOpsManagerProps = {
  canManage: boolean;
};

export function MasterOpsManager({ canManage }: MasterOpsManagerProps) {
  const [tab, setTab] = useState<"harvesters" | "trucks" | "tariff">("harvesters");
  const [harvesters, setHarvesters] = useState<HarvesterRow[]>([]);
  const [trucks, setTrucks] = useState<TruckRow[]>([]);
  const [tariff, setTariff] = useState({
    name: "Tarif Ilustratif Simulasi Kebun 2026",
    dailyBasisKg: "1000",
    baseDailyWageIdr: "145000",
    excessBonusPerKgIdr: "160",
    looseFruitBonusPerKgIdr: "350",
    varianceAlertPct: "5",
    tareDeviationAlertKg: "250",
  });
  const [hForm, setHForm] = useState({ employeeCode: "", name: "", afdeling: "Afdeling 1", phone: "" });
  const [tForm, setTForm] = useState({ plateNumber: "", driverName: "", capacityTon: "8", standardTareKg: "3450" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/master-ops");
      const json = (await res.json()) as {
        success: boolean;
        data?: {
          harvesters: HarvesterRow[];
          trucks: TruckRow[];
          activeTariff: TariffRow | null;
        };
        error?: { message: string };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.error?.message ?? "Gagal memuat data master operasional.");
        return;
      }
      setHarvesters(json.data.harvesters);
      setTrucks(json.data.trucks);
      if (json.data.activeTariff) {
        const a = json.data.activeTariff;
        setTariff({
          name: a.name,
          dailyBasisKg: String(a.dailyBasisKg),
          baseDailyWageIdr: String(a.baseDailyWageIdr),
          excessBonusPerKgIdr: String(a.excessBonusPerKgIdr),
          looseFruitBonusPerKgIdr: String(a.looseFruitBonusPerKgIdr),
          varianceAlertPct: String(a.varianceAlertPct),
          tareDeviationAlertKg: String(a.tareDeviationAlertKg),
        });
      }
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function submitEntity(entity: "harvester" | "truck" | "tariff", payload: unknown) {
    setError(null);
    setNotice(null);
    const res = await fetch("/api/master-ops", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, payload }),
    });
    const json = (await res.json()) as { success: boolean; error?: { message: string } };
    if (!res.ok || !json.success) {
      setError(json.error?.message ?? "Gagal menyimpan data.");
      return;
    }
    setNotice("Data master operasional berhasil disimpan.");
    await loadAll();
  }

  async function toggleActive(entity: "harvester" | "truck", id: string, nextActive: boolean) {
    setError(null);
    const res = await fetch("/api/master-ops", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, id, isActive: nextActive }),
    });
    if (res.ok) await loadAll();
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Master Operasional (Pemanen, Armada &amp; Tarif)
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola daftar pemanen, armada truk beserta tara standar, dan tarif
          ilustratif upah/premi serta ambang peringatan selisih timbang.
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

      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={tab === "harvesters" ? "default" : "outline"} onClick={() => setTab("harvesters")}>
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>Pemanen ({harvesters.length})</span>
        </Button>
        <Button type="button" size="sm" variant={tab === "trucks" ? "default" : "outline"} onClick={() => setTab("trucks")}>
          <Truck className="h-4 w-4" aria-hidden="true" />
          <span>Armada Truk ({trucks.length})</span>
        </Button>
        {canManage ? (
          <Button type="button" size="sm" variant={tab === "tariff" ? "default" : "outline"} onClick={() => setTab("tariff")}>
            <Coins className="h-4 w-4" aria-hidden="true" />
            <span>Tarif &amp; Ambang Peringatan</span>
          </Button>
        ) : null}
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat master operasional...</p>
      ) : tab === "harvesters" ? (
        <div className="space-y-4">
          {canManage ? (
            <Card>
              <CardHeader><CardTitle>Tambah Pemanen</CardTitle></CardHeader>
              <CardContent>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void submitEntity("harvester", hForm).then(() =>
                      setHForm({ employeeCode: "", name: "", afdeling: "Afdeling 1", phone: "" }),
                    );
                  }}
                  className="grid gap-3 md:grid-cols-5"
                >
                  <Input required placeholder="Kode (PMN-007)" value={hForm.employeeCode} onChange={(e) => setHForm({ ...hForm, employeeCode: e.target.value })} />
                  <Input required placeholder="Nama pemanen" value={hForm.name} onChange={(e) => setHForm({ ...hForm, name: e.target.value })} />
                  <Input required placeholder="Afdeling" value={hForm.afdeling} onChange={(e) => setHForm({ ...hForm, afdeling: e.target.value })} />
                  <Input placeholder="No. HP (opsional)" value={hForm.phone} onChange={(e) => setHForm({ ...hForm, phone: e.target.value })} />
                  <Button type="submit">Simpan Pemanen</Button>
                </form>
              </CardContent>
            </Card>
          ) : null}

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-center text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-center font-medium">Kode</th>
                  <th className="px-4 py-3 text-center font-medium">Nama</th>
                  <th className="px-4 py-3 text-center font-medium">Afdeling</th>
                  <th className="px-4 py-3 text-center font-medium">Telepon</th>
                  <th className="px-4 py-3 text-center font-medium">Status</th>
                  {canManage ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {harvesters.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-center font-medium">{row.employeeCode}</td>
                    <td className="px-4 py-3 text-center">{row.name}</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">{row.afdeling}</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">{row.phone ?? "-"}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={row.isActive ? "secondary" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge>
                    </td>
                    {canManage ? (
                      <td className="px-4 py-3 text-center">
                        <IconActionButton
                          label={row.isActive ? `Nonaktifkan ${row.name}` : `Aktifkan ${row.name}`}
                          tone={row.isActive ? "danger" : "primary"}
                          onClick={() => void toggleActive("harvester", row.id, !row.isActive)}
                        >
                          {row.isActive ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                        </IconActionButton>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : tab === "trucks" ? (
        <div className="space-y-4">
          {canManage ? (
            <Card>
              <CardHeader><CardTitle>Tambah Armada Truk</CardTitle></CardHeader>
              <CardContent>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void submitEntity("truck", {
                      plateNumber: tForm.plateNumber,
                      driverName: tForm.driverName,
                      capacityTon: Number(tForm.capacityTon),
                      standardTareKg: Number(tForm.standardTareKg),
                    }).then(() => setTForm({ plateNumber: "", driverName: "", capacityTon: "8", standardTareKg: "3450" }));
                  }}
                  className="grid gap-3 md:grid-cols-5"
                >
                  <Input required placeholder="No. Polisi (BM 8104 AP)" value={tForm.plateNumber} onChange={(e) => setTForm({ ...tForm, plateNumber: e.target.value })} />
                  <Input required placeholder="Nama sopir" value={tForm.driverName} onChange={(e) => setTForm({ ...tForm, driverName: e.target.value })} />
                  <Input required type="number" step="0.1" placeholder="Kapasitas (ton)" value={tForm.capacityTon} onChange={(e) => setTForm({ ...tForm, capacityTon: e.target.value })} />
                  <Input required type="number" step="10" placeholder="Tara Standar (kg)" value={tForm.standardTareKg} onChange={(e) => setTForm({ ...tForm, standardTareKg: e.target.value })} />
                  <Button type="submit">Simpan Truk</Button>
                </form>
              </CardContent>
            </Card>
          ) : null}

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-center text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-center font-medium">No. Polisi</th>
                  <th className="px-4 py-3 text-center font-medium">Sopir</th>
                  <th className="px-4 py-3 text-center font-medium">Kapasitas (ton)</th>
                  <th className="px-4 py-3 text-center font-medium">Tara Standar (kg)</th>
                  <th className="px-4 py-3 text-center font-medium">Status</th>
                  {canManage ? <th className="px-4 py-3 text-center font-medium">Aksi</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {trucks.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 text-center font-medium">{row.plateNumber}</td>
                    <td className="px-4 py-3 text-center">{row.driverName}</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.capacityTon.toFixed(1)}</td>
                    <td className="px-4 py-3 text-center tabular-nums">{row.standardTareKg.toFixed(0)}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={row.isActive ? "secondary" : "outline"}>{row.isActive ? "Aktif" : "Nonaktif"}</Badge>
                    </td>
                    {canManage ? (
                      <td className="px-4 py-3 text-center">
                        <IconActionButton
                          label={row.isActive ? `Nonaktifkan ${row.plateNumber}` : `Aktifkan ${row.plateNumber}`}
                          tone={row.isActive ? "danger" : "primary"}
                          onClick={() => void toggleActive("truck", row.id, !row.isActive)}
                        >
                          {row.isActive ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                        </IconActionButton>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Konfigurasi Tarif Ilustratif &amp; Ambang Peringatan</CardTitle>
            <CardDescription>
              Digunakan untuk kalkulasi server-side upah/premi ilustratif dan
              deteksi otomatis tiket timbang PERLU_VERIFIKASI.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submitEntity("tariff", {
                  name: tariff.name,
                  dailyBasisKg: Number(tariff.dailyBasisKg),
                  baseDailyWageIdr: Number(tariff.baseDailyWageIdr),
                  excessBonusPerKgIdr: Number(tariff.excessBonusPerKgIdr),
                  looseFruitBonusPerKgIdr: Number(tariff.looseFruitBonusPerKgIdr),
                  varianceAlertPct: Number(tariff.varianceAlertPct),
                  tareDeviationAlertKg: Number(tariff.tareDeviationAlertKg),
                });
              }}
              className="grid gap-4 md:grid-cols-3"
            >
              <div className="space-y-1 md:col-span-3">
                <label className="text-xs text-muted-foreground">Nama Profil Tarif</label>
                <Input value={tariff.name} onChange={(e) => setTariff({ ...tariff, name: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Basis Harian (kg/HK)</label>
                <Input type="number" value={tariff.dailyBasisKg} onChange={(e) => setTariff({ ...tariff, dailyBasisKg: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Upah Pokok Harian (Rp)</label>
                <Input type="number" value={tariff.baseDailyWageIdr} onChange={(e) => setTariff({ ...tariff, baseDailyWageIdr: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Premi Lebih Basis (Rp/kg)</label>
                <Input type="number" value={tariff.excessBonusPerKgIdr} onChange={(e) => setTariff({ ...tariff, excessBonusPerKgIdr: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Premi Brondolan (Rp/kg)</label>
                <Input type="number" value={tariff.looseFruitBonusPerKgIdr} onChange={(e) => setTariff({ ...tariff, looseFruitBonusPerKgIdr: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Ambang Selisih TPH (%)</label>
                <Input type="number" step="0.5" value={tariff.varianceAlertPct} onChange={(e) => setTariff({ ...tariff, varianceAlertPct: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Ambang Deviasi Tara (kg)</label>
                <Input type="number" value={tariff.tareDeviationAlertKg} onChange={(e) => setTariff({ ...tariff, tareDeviationAlertKg: e.target.value })} />
              </div>
              <div className="md:col-span-3 flex justify-end">
                <Button type="submit">
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan Tarif Aktif</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
