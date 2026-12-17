"use client";

import { useActionState, useState } from "react";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginAction, type LoginActionState } from "@/features/auth/actions";

const DEMO_ACCOUNT_EMAILS = [
  { role: "ADMIN", email: "admin@agroplan.local" },
  { role: "PENGELOLA", email: "pengelola@agroplan.local" },
  { role: "SUPERVISOR", email: "supervisor@agroplan.local" },
  { role: "PETUGAS_PENCATAT", email: "petugas@agroplan.local" },
] as const;

type LoginFormProps = {
  showDemoHints: boolean;
};

const INITIAL_STATE: LoginActionState = { error: null };

export function LoginForm({ showDemoHints }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    INITIAL_STATE,
  );
  const [email, setEmail] = useState("");

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Sprout className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-semibold">AgroPlan</span>
        </div>
        <CardTitle>Masuk ke Sistem Perencanaan Kebun</CardTitle>
        <CardDescription>
          Gunakan akun resmi sesuai peran Anda untuk mengakses dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground"
            >
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nama@agroplan.local"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground"
            >
              Kata Sandi
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Masukkan kata sandi"
            />
          </div>

          {state.error ? (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {state.error}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Memverifikasi..." : "Masuk"}
          </Button>
        </form>

        {showDemoHints ? (
          <div className="mt-6 border-t border-border pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              Akun Demo Evaluasi (isi cepat email; lihat kata sandi demo di
              README):
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {DEMO_ACCOUNT_EMAILS.map((account) => (
                <Button
                  key={account.role}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEmail(account.email)}
                >
                  {account.role}
                </Button>
              ))}
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
