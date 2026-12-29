"use client";

import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconActionButton } from "@/components/ui/icon-action-button";

type FeatureHeaderProps = { title: string; description: string; actions?: ReactNode; onRefresh?: () => void; refreshLabel?: string };

export function FeatureHeader({ title, description, actions, onRefresh, refreshLabel = "Muat ulang data" }: FeatureHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex items-center gap-2">
        {actions}
        {onRefresh ? (
          <IconActionButton label={refreshLabel} onClick={onRefresh}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </IconActionButton>
        ) : null}
      </div>
    </div>
  );
}

export function AlertBanner({ error, notice }: { error?: string | null; notice?: string | null }) {
  return (
    <>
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
    </>
  );
}

export function TableStateRow({ colSpan, message }: { colSpan: number; message: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-6 text-center text-muted-foreground">{message}</td>
    </tr>
  );
}

type FilterOption<T extends string> = { value: T; label: string };

export function FilterPills<T extends string>({ options, value, onChange }: { options: readonly FilterOption<T>[]; value: T; onChange: (next: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <Button key={opt.value} type="button" size="sm" variant={value === opt.value ? "default" : "outline"} onClick={() => onChange(opt.value)}>
          {opt.label}
        </Button>
      ))}
    </div>
  );
}
