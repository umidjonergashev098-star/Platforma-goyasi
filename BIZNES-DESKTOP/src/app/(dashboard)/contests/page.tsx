"use client";

import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { contests } from "@/lib/erp-mock";
import { Plus, Trophy, Users } from "lucide-react";

export default function ContestsPage() {
  const active = contests.filter((c) => c.status === "active");
  const totalParticipants = contests.reduce((s, c) => s + c.participants, 0);

  return (
    <>
      <PageHeader
        title="Konkurslar"
        subtitle="Mijozlarni qiziqtirib turuvchi tanlovlar va lototron 🎯"
        action={
          <Button>
            <Plus size={16} /> Konkurs yaratish
          </Button>
        }
      />
      <StatTiles
        cols={2}
        items={[
          { label: "Aktiv konkurslar", value: `${active.length}`, icon: Trophy, tone: "gold" },
          { label: "Jami ishtirokchilar", value: `${totalParticipants}`, icon: Users, tone: "success" },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {contests.map((c) => (
          <NeuCard key={c.id} className={c.status === "active" ? "ring-1 ring-gold/30" : ""}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Trophy size={20} />
                </div>
                <h3 className="text-base font-semibold">{c.title}</h3>
              </div>
              <Badge tone={c.status === "active" ? "success" : "muted"}>
                {c.status === "active" ? "Aktiv" : "Tugagan"}
              </Badge>
            </div>
            <div className="mt-4 rounded-xl bg-surface px-4 py-3">
              <div className="text-xs text-muted">Bosh sovrin</div>
              <div className="font-semibold text-gold">{c.prize}</div>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-muted">
              <span>👥 {c.participants} ishtirokchi</span>
              <span>Tugashi: {c.ends}</span>
            </div>
            {c.status === "active" && (
              <div className="mt-4 flex gap-2">
                <Button>G'olibni aniqlash (random)</Button>
                <Button variant="ghost">Tahrirlash</Button>
              </div>
            )}
          </NeuCard>
        ))}
      </div>
    </>
  );
}
