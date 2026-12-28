import * as React from "react";

type FormFieldProps = { label: string; error?: string; className?: string; children: React.ReactNode };

export function FormField({ label, error, className = "", children }: FormFieldProps) {
  return (
    <label className={`block space-y-1.5 text-xs font-medium text-[#132a1e] ${className}`}>
      <span>{label}</span>
      {children}
      {error ? <span className="block text-[11px] text-destructive">{error}</span> : null}
    </label>
  );
}

export const INPUT_CLASS =
  "w-full rounded-xl border border-input bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-[#132a1e] focus:border-[#132a1e] focus:outline-none";
