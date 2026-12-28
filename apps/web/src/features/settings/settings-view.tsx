"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, RefreshCw, ShieldCheck, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconActionButton } from "@/components/ui/icon-action-button";

type HealthResponse = {
  status: string;
  timestamp: string;
  dependencies: {
    database: "ok" | "unavailable";
    mlApi: {
      status: "ok" | "unavailable";
      loadedModelVersion: string | null;
    };
  };
};

type SettingsViewProps = {
  userName: string;
  userEmail: string;
  role: string;
  roleLabel: string;
  accessibleRoutes: readonly string[];
};

export function SettingsView({
  userName,
  userEmail,
  role,
  roleLabel,
  accessibleRoutes,
}: SettingsViewProps) {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const loadHealth = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/health");
      const json = (await res.json()) as {
        success: boolean;
        data?: HealthResponse;
      };
      if (json.success && json.data) {
        setHealth(json.data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadHealth();
  }, [loadHealth]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Pengaturan Akun &amp; Status Sistem
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Informasi profil aktif, hak akses RBAC peran Anda, dan konektivitas
            layanan PostgreSQL serta ML Engine.
          </p>
        </div>
        <IconActionButton
          label="Cek ulang kesehatan sistem"
          onClick={() => void loadHealth()}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </IconActionButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Profil &amp; Hak Akses RBAC</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nama</span>
              <span className="font-medium">{userName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{userEmail}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Peran Aktif</span>
              <Badge variant="secondary">
                {roleLabel} ({role})
              </Badge>
            </div>
            <div className="border-t border-border pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Modul yang Dapat Diakses ({accessibleRoutes.length}):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {accessibleRoutes.map((label) => (
                  <Badge key={label} variant="outline">
                    {label}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Konektivitas Layanan</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {loading || !health ? (
              <p className="text-muted-foreground">
                Memeriksa status database dan ML API...
              </p>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Database PostgreSQL
                  </span>
                  <Badge
                    variant={
                      health.dependencies.database === "ok"
                        ? "secondary"
                        : "destructive"
                    }
                  >
                    {health.dependencies.database === "ok"
                      ? "Terhubung"
                      : "Tidak Terjangkau"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    FastAPI ML Engine
                  </span>
                  <Badge
                    variant={
                      health.dependencies.mlApi.status === "ok"
                        ? "secondary"
                        : "destructive"
                    }
                  >
                    {health.dependencies.mlApi.status === "ok"
                      ? "Sehat"
                      : "Cold Start / Offline"}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Model Baseline Terdeteksi
                  </span>
                  <span className="font-medium">
                    {health.dependencies.mlApi.loadedModelVersion ?? "-"}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Pemeriksaan Terakhir</span>
                  <span>
                    {new Date(health.timestamp).toLocaleTimeString("id-ID")}
                  </span>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
