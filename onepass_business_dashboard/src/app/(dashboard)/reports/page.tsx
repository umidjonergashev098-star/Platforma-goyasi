"use client";

import { TopProductsChart } from "@/components/dashboard/StatsCharts";
import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { abcProducts, topProductsBar } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { BarChart3, Boxes, Percent, TrendingUp } from "lucide-react";

const groupTone: Record<string, "success" | "gold" | "muted"> = { A: "success", B: "gold", C: "muted" };

export default function ReportsPage() {
  const totalRevenue = abcProducts.reduce((s, p) => s + p.revenue, 0);

  return (
    <>
      <PageHeader title="Hisobotlar" subtitle="ABC-tahlil, foyda, aylanma va sotuv ko'rsatkichlari" />
      <StatTiles
        items={[
          { label: "Oylik aylanma", value: sum(totalRevenue), icon: TrendingUp, tone: "gold" },
          { label: "O'rtacha margin", value: "27%", icon: Percent, tone: "success" },
          { label: "A-guruh tovarlari", value: `${abcProducts.filter((p) => p.group === "A").length}`, icon: Boxes },
          { label: "Aylanma tezligi", value: "x4.2 / oy", icon: BarChart3 },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">TOP-5 tovar (ming so'm)</h2>
          <TopProductsChart data={topProductsBar} />
        </NeuCard>

        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">ABC-tahlil</h2>
          <p className="mb-3 text-xs text-muted">
            A — eng daromadli (80%), B — o'rtacha (15%), C — kam (5%). Assortimentni optimallashtirish uchun.
          </p>
          <div className="space-y-2">
            {abcProducts.map((p) => (
              <div key={p.name} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-2.5">
                <Badge tone={groupTone[p.group]}>{p.group}</Badge>
                <span className="flex-1 text-sm">{p.name}</span>
                <span className="text-xs text-muted">{p.share}%</span>
                <span className="text-sm font-medium text-gold">{sum(p.revenue)}</span>
              </div>
            ))}
          </div>
        </NeuCard>
      </div>

      <NeuCard className="mt-5">
        <h2 className="mb-4 text-lg font-semibold">Tayyor hisobotlar</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Sotuv hisoboti (kun/oy/yil)",
            "Ombor qoldiq qiymati",
            "Foyda-zarar (P&L)",
            "Kassir bo'yicha sotuv",
            "Mijoz aylanmasi (retention)",
            "Soliq / QQS hisoboti",
          ].map((r) => (
            <div key={r} className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm">
              <span>{r}</span>
              <span className="text-xs text-gold">Yuklab olish →</span>
            </div>
          ))}
        </div>
      </NeuCard>
    </>
  );
}
