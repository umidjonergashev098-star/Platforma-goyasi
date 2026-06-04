"use client";

import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  gold: "gold-gradient text-background font-semibold shadow-gold hover:brightness-105",
  outline: "border border-gold text-gold hover:bg-gold/10",
  ghost: "text-muted hover:text-white hover:bg-white/5",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
};

export function Button({
  children,
  variant = "gold",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm transition active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
