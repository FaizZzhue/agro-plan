import * as React from "react";
import { cn } from "@/lib/utils";

type IconActionButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  tone?: "default" | "primary" | "danger";
};

const TONE_STYLES: Record<NonNullable<IconActionButtonProps["tone"]>, string> = {
  default:
    "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-secondary-foreground",
  primary:
    "border-primary/30 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground",
  danger:
    "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground",
};

export function IconActionButton({
  label,
  tone = "default",
  className,
  children,
  ...props
}: IconActionButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        TONE_STYLES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
