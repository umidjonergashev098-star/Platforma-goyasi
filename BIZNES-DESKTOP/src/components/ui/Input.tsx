"use client";

import { cn } from "@/lib/cn";
import type { InputHTMLAttributes, ReactNode } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: ReactNode;
}

export function Input({ label, hint, className, ...rest }: FieldProps) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-xs text-muted">{label}</span>}
      <input
        className={cn(
          "w-full rounded-xl bg-surface px-4 py-3 text-sm text-white outline-none",
          "border border-border focus:border-gold transition placeholder:text-muted/60",
          className,
        )}
        {...rest}
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}
