import { NeuCard } from "@/components/ui/NeuCard";
import type { LucideIcon } from "lucide-react";

export interface StatTile {
  label: string;
  value: string;
  icon?: LucideIcon;
  tone?: "gold" | "success" | "danger" | "info" | "default";
  hint?: string;
}

const toneColor: Record<string, string> = {
  gold: "text-gold",
  success: "text-success",
  danger: "text-danger",
  info: "text-info",
  default: "text-white",
};

export function StatTiles({ items, cols = 4 }: { items: StatTile[]; cols?: 2 | 3 | 4 }) {
  const colClass = cols === 2 ? "sm:grid-cols-2" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4";
  return (
    <div className={`grid grid-cols-1 gap-4 ${colClass}`}>
      {items.map((s, i) => {
        const Icon = s.icon;
        return (
          <NeuCard key={i}>
            <div className="flex items-start justify-between">
              {Icon && (
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Icon size={20} />
                </div>
              )}
              {s.hint && <span className="text-xs text-muted">{s.hint}</span>}
            </div>
            <div className={`mt-3 text-2xl font-bold ${toneColor[s.tone ?? "default"]}`}>{s.value}</div>
            <div className="mt-1 text-xs text-muted">{s.label}</div>
          </NeuCard>
        );
      })}
    </div>
  );
}
