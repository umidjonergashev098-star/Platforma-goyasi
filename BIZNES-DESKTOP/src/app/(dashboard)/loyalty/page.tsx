"use client";

import { SegmentsChart } from "@/components/dashboard/StatsCharts";
import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { loyaltyKpi, loyaltyTiers, pointsActivity, topLoyalCustomers } from "@/lib/erp-mock";
import { groupNumber, sum } from "@/lib/format";
import { Gift, Sparkles, TrendingUp, Users } from "lucide-react";

const tierTone: Record<string, "gold" | "info" | "muted" | "success"> = {
  Oltin: "gold",
  Kumush: "info",
  Bronza: "muted",
  Platina: "success",
};

export default function LoyaltyPage() {
  return (
    <>
      <PageHeader
        title="Loyalty / Nakopitel"
        subtitle="QR orqali ball to'plash — bizning unikal kuchimiz 💎"
      />

      <div className="mb-5 rounded-2xl bg-gradient-to-r from-gold/20 to-transparent p-5 ring-1 ring-gold/30">
        <div className="flex items-center gap-3">
          <Sparkles className="text-gold" />
          <p className="text-sm text-gold-light">
            Mijoz QR'ni skanerlaydi → xaridning bir qismini <b>ball (nakopitel)</b> sifatida oladi → keyingi xaridda yoki sovg'aga ishlatadi. Bu mijozni qaytib keltiradi va sodiq bazani yaratadi.
          </p>
        </div>
      </div>

      <StatTiles
        items={[
          { label: "Loyalty a'zolari", value: groupNumber(loyaltyKpi.members), icon: Users, tone: "gold" },
          { label: "Berilgan ballar", value: groupNumber(loyaltyKpi.pointsIssued), icon: Sparkles, tone: "success" },
          { label: "Ishlatilgan ballar", value: groupNumber(loyaltyKpi.pointsRedeemed), icon: Gift, tone: "info" },
          { label: "Faollik darajasi", value: `${loyaltyKpi.activeRate}%`, icon: TrendingUp },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Darajalar (tier)</h2>
          <SegmentsChart data={loyaltyTiers} />
        </NeuCard>

        <NeuCard className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">Ball harakati (real-time)</h2>
          <div className="space-y-2">
            {pointsActivity.map((a, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3">
                <div>
                  <div className="text-sm font-medium">{a.customer}</div>
                  <div className="text-xs text-muted">{a.type} · {a.time}</div>
                </div>
                <span className={a.points >= 0 ? "font-semibold text-success" : "font-semibold text-danger"}>
                  {a.points >= 0 ? "+" : ""}{groupNumber(a.points)} ball
                </span>
              </div>
            ))}
          </div>
        </NeuCard>
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">Eng sodiq mijozlar</h2>
        <DataTable
          columns={[
            { key: "name", label: "Mijoz" },
            { key: "tier", label: "Daraja" },
            { key: "points", label: "Ballar", align: "right" },
            { key: "visits", label: "Tashriflar", align: "center" },
            { key: "spent", label: "Jami xarid", align: "right" },
          ]}
          rows={topLoyalCustomers.map((c) => ({
            name: <span className="font-medium">{c.name}</span>,
            tier: <Badge tone={tierTone[c.tier] ?? "muted"}>{c.tier}</Badge>,
            points: <span className="font-semibold text-gold">{groupNumber(c.points)}</span>,
            visits: c.visits,
            spent: sum(c.spent),
          }))}
        />
      </div>
    </>
  );
}
