"use client";

import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { recentSales, salesByDay } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { Receipt, ShoppingBag, TrendingUp, Wallet } from "lucide-react";

export default function SalesPage() {
  const weekRevenue = salesByDay.reduce((s, d) => s + d.revenue, 0);
  const weekVisits = salesByDay.reduce((s, d) => s + d.visits, 0);

  return (
    <>
      <PageHeader title="Sotuvlar" subtitle="Savdo analitikasi va so'nggi cheklar" />
      <StatTiles
        items={[
          { label: "Bugungi savdo", value: sum(2_460_000), icon: Wallet, tone: "gold" },
          { label: "Haftalik savdo", value: sum(weekRevenue), icon: TrendingUp, tone: "success" },
          { label: "O'rtacha chek", value: sum(Math.round(weekRevenue / weekVisits)), icon: Receipt },
          { label: "Cheklar (hafta)", value: `${weekVisits}`, icon: ShoppingBag },
        ]}
      />

      <NeuCard className="mt-5">
        <h2 className="mb-4 text-lg font-semibold">Haftalik savdo dinamikasi</h2>
        <RevenueChart data={salesByDay} />
      </NeuCard>

      <div className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">So'nggi cheklar</h2>
        <DataTable
          columns={[
            { key: "id", label: "Chek" },
            { key: "time", label: "Vaqt" },
            { key: "cashier", label: "Kassir" },
            { key: "items", label: "Tovar", align: "center" },
            { key: "pay", label: "To'lov" },
            { key: "total", label: "Summa", align: "right" },
          ]}
          rows={recentSales.map((s) => ({
            id: <span className="font-medium">{s.id}</span>,
            time: <span className="text-muted">{s.time}</span>,
            cashier: s.cashier,
            items: s.items,
            pay: <Badge tone={s.pay === "Karta" ? "info" : s.pay === "QR" ? "gold" : "muted"}>{s.pay}</Badge>,
            total: sum(s.total),
          }))}
        />
      </div>
    </>
  );
}
