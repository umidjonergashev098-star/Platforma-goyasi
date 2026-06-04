"use client";

import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { rewards } from "@/lib/erp-mock";
import { groupNumber } from "@/lib/format";
import { Gift, Plus, Sparkles } from "lucide-react";

export default function RewardsPage() {
  const totalClaimed = rewards.reduce((s, r) => s + r.claimed, 0);

  return (
    <>
      <PageHeader
        title="Mukofotlar / Sovg'alar"
        subtitle="Mijozlar to'plagan ballarini almashtiradigan sovg'alar 🎁"
        action={
          <Button>
            <Plus size={16} /> Mukofot qo'shish
          </Button>
        }
      />
      <StatTiles
        cols={2}
        items={[
          { label: "Mukofot turlari", value: `${rewards.length}`, icon: Gift, tone: "gold" },
          { label: "Jami almashtirilgan", value: `${totalClaimed}`, icon: Sparkles, tone: "success" },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((r) => (
          <NeuCard key={r.id}>
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                <Gift size={20} />
              </div>
              <Badge tone={r.active ? "success" : "muted"}>{r.active ? "Aktiv" : "Nofaol"}</Badge>
            </div>
            <h3 className="mt-3 text-base font-semibold">{r.name}</h3>
            <p className="text-xs text-muted">{r.type}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="flex items-center gap-1 font-bold text-gold">
                <Sparkles size={15} /> {groupNumber(r.cost)} ball
              </span>
              <span className="text-xs text-muted">{r.claimed} marta olindi</span>
            </div>
          </NeuCard>
        ))}
      </div>
    </>
  );
}
