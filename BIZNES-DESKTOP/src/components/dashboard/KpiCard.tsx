import { NeuCard } from "@/components/ui/NeuCard";
import type { LucideIcon } from "lucide-react";

export function KpiCard({
  label,
  value,
  icon: Icon,
  delta,
  deltaPositive = true,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: string;
  deltaPositive?: boolean;
}) {
  return (
    <NeuCard>
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
          <Icon size={22} />
        </div>
        {delta && (
          <span className={deltaPositive ? "text-xs text-success" : "text-xs text-danger"}>
            {delta}
          </span>
        )}
      </div>
      <div className="mt-4 text-2xl font-bold">{value}</div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </NeuCard>
  );
}
