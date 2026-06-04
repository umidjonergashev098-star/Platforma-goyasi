"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { shifts } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { Banknote, Clock, CreditCard, Receipt } from "lucide-react";

export default function ShiftsPage() {
  const totalRevenue = shifts.reduce((s, x) => s + x.revenue, 0);
  const totalCash = shifts.reduce((s, x) => s + x.cash, 0);
  const totalCard = shifts.reduce((s, x) => s + x.card, 0);

  return (
    <>
      <PageHeader title="Kassa smenalari" subtitle="X/Z hisobotlar — smena bo'yicha tushum nazorati" />
      <StatTiles
        items={[
          { label: "Jami tushum (smenalar)", value: sum(totalRevenue), icon: Receipt, tone: "gold" },
          { label: "Naqd", value: sum(totalCash), icon: Banknote, tone: "success" },
          { label: "Karta", value: sum(totalCard), icon: CreditCard, tone: "info" },
          { label: "Ochiq smena", value: "1", icon: Clock },
        ]}
      />

      <div className="mt-5">
        <DataTable
          minWidth={820}
          columns={[
            { key: "cashier", label: "Kassir" },
            { key: "open", label: "Ochilish" },
            { key: "close", label: "Yopilish" },
            { key: "sales", label: "Sotuv", align: "center" },
            { key: "cash", label: "Naqd", align: "right" },
            { key: "card", label: "Karta", align: "right" },
            { key: "revenue", label: "Jami", align: "right" },
            { key: "status", label: "Holat", align: "center" },
          ]}
          rows={shifts.map((s) => ({
            cashier: <span className="font-medium">{s.cashier}</span>,
            open: <span className="text-muted">{s.open}</span>,
            close: <span className="text-muted">{s.close}</span>,
            sales: s.sales,
            cash: sum(s.cash),
            card: sum(s.card),
            revenue: <span className="font-semibold text-gold">{sum(s.revenue)}</span>,
            status:
              s.status === "open" ? <Badge tone="success">Ochiq</Badge> : <Badge tone="muted">Yopilgan</Badge>,
          }))}
        />
      </div>
    </>
  );
}
