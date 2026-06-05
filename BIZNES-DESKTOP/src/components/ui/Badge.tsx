import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Tone = "gold" | "success" | "danger" | "info" | "muted";

const tones: Record<Tone, string> = {
  gold: "bg-gold/15 text-gold",
  success: "bg-success/15 text-success",
  danger: "bg-danger/15 text-danger",
  info: "bg-info/15 text-info",
  muted: "bg-white/5 text-muted",
};

export function Badge({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
