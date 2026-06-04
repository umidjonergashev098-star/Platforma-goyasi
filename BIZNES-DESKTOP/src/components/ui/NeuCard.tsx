import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function NeuCard({
  children,
  className,
  inset = false,
}: {
  children: ReactNode;
  className?: string;
  inset?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-card rounded-2xl p-5",
        inset ? "shadow-neu-inset" : "shadow-neu",
        className,
      )}
    >
      {children}
    </div>
  );
}
