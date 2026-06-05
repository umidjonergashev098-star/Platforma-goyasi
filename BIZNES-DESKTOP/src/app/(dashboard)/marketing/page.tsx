"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { campaigns } from "@/lib/erp-mock";
import { MousePointerClick, Plus, Send, Users } from "lucide-react";

const segments = [
  { name: "Barchasi", count: 1_240 },
  { name: "VIP", count: 44 },
  { name: "Yangi (30 kun)", count: 180 },
  { name: "Uxlayotgan", count: 210 },
];

export default function MarketingPage() {
  const sent = campaigns.reduce((s, c) => s + c.sent, 0);
  const opened = campaigns.reduce((s, c) => s + c.opened, 0);

  return (
    <>
      <PageHeader
        title="Marketing — Push / SMS"
        subtitle="Maqsadli kampaniyalar bilan mijozlarni qaytaring"
        action={
          <Button>
            <Plus size={16} /> Kampaniya yaratish
          </Button>
        }
      />
      <StatTiles
        cols={3}
        items={[
          { label: "Yuborilgan xabarlar", value: `${sent}`, icon: Send, tone: "gold" },
          { label: "Ochilgan", value: `${opened}`, icon: MousePointerClick, tone: "success" },
          { label: "Auditoriya bazasi", value: "1 240", icon: Users },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Segmentlar</h2>
          <div className="space-y-2">
            {segments.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3">
                <span className="text-sm">{s.name}</span>
                <span className="text-sm font-semibold text-gold">{s.count}</span>
              </div>
            ))}
          </div>
        </NeuCard>

        <div className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Kampaniyalar</h2>
          <DataTable
            minWidth={560}
            columns={[
              { key: "name", label: "Kampaniya" },
              { key: "channel", label: "Kanal" },
              { key: "audience", label: "Auditoriya" },
              { key: "ctr", label: "CTR", align: "center" },
              { key: "status", label: "Holat" },
            ]}
            rows={campaigns.map((c) => ({
              name: <span className="font-medium">{c.name}</span>,
              channel: <Badge tone="info">{c.channel}</Badge>,
              audience: <span className="text-muted">{c.audience}</span>,
              ctr: c.ctr > 0 ? `${c.ctr}%` : "—",
              status: <Badge tone={c.status === "Yuborildi" ? "success" : "gold"}>{c.status}</Badge>,
            }))}
          />
        </div>
      </div>
    </>
  );
}
