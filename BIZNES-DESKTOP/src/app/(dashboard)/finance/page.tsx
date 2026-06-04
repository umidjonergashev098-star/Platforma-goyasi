"use client";

import { CashflowChart } from "@/components/erp/CashflowChart";
import { StatTiles } from "@/components/erp/StatTiles";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { cashflow, pnl } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { Coins, TrendingDown, TrendingUp, Wallet } from "lucide-react";

function Row({ label, value, strong, tone }: { label: string; value: string; strong?: boolean; tone?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-2.5 text-sm last:border-0">
      <span className="text-muted">{label}</span>
      <span className={`${strong ? "text-base font-bold" : ""} ${tone ?? ""}`}>{value}</span>
    </div>
  );
}

export default function FinancePage() {
  return (
    <>
      <PageHeader title="Moliya" subtitle="Pul oqimi (cashflow) va foyda-zarar (P&L)" />
      <StatTiles
        items={[
          { label: "Oylik tushum", value: sum(pnl.revenue), icon: TrendingUp, tone: "success" },
          { label: "Tannarx (COGS)", value: sum(pnl.cogs), icon: TrendingDown, tone: "danger" },
          { label: "Sof foyda", value: sum(pnl.net), icon: Wallet, tone: "gold" },
          { label: "Margin", value: `${pnl.margin}%`, icon: Coins },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NeuCard className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">Tushum va xarajat (6 oy)</h2>
          <CashflowChart data={cashflow} />
        </NeuCard>

        <NeuCard>
          <h2 className="mb-3 text-lg font-semibold">Foyda-zarar (P&L)</h2>
          <Row label="Tushum" value={sum(pnl.revenue)} />
          <Row label="Tannarx (COGS)" value={`-${sum(pnl.cogs)}`} tone="text-danger" />
          <Row label="Yalpi foyda" value={sum(pnl.gross)} tone="text-success" />
          <Row label="Operatsion xarajat" value={`-${sum(pnl.opex)}`} tone="text-danger" />
          <Row label="Sof foyda" value={sum(pnl.net)} strong tone="text-gold" />
        </NeuCard>
      </div>
    </>
  );
}
