"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { purchases, suppliers } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { Plus, Truck, Users, Wallet } from "lucide-react";

export default function ProcurementPage() {
  const totalDebt = suppliers.reduce((s, x) => s + x.debt, 0);

  return (
    <>
      <PageHeader
        title="Xaridlar"
        subtitle="Yetkazib beruvchilar, buyurtmalar va kreditorlik qarzi"
        action={
          <Button>
            <Plus size={16} /> Buyurtma yaratish
          </Button>
        }
      />
      <StatTiles
        cols={3}
        items={[
          { label: "Yetkazib beruvchilar", value: `${suppliers.length}`, icon: Users },
          { label: "Yetkazuvchilarga qarz", value: sum(totalDebt), icon: Wallet, tone: "danger" },
          { label: "Oylik buyurtmalar", value: `${purchases.length}`, icon: Truck },
        ]}
      />

      <div className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">Yetkazib beruvchilar</h2>
        <DataTable
          columns={[
            { key: "name", label: "Nomi" },
            { key: "phone", label: "Telefon" },
            { key: "orders", label: "Buyurtmalar", align: "center" },
            { key: "debt", label: "Qarz", align: "right" },
          ]}
          rows={suppliers.map((s) => ({
            name: <span className="font-medium">{s.name}</span>,
            phone: <span className="text-muted">{s.phone}</span>,
            orders: s.orders,
            debt: s.debt > 0 ? <span className="text-danger">{sum(s.debt)}</span> : <span className="text-success">0</span>,
          }))}
        />
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">So'nggi buyurtmalar (prixod)</h2>
        <DataTable
          columns={[
            { key: "id", label: "Hujjat" },
            { key: "date", label: "Sana" },
            { key: "supplier", label: "Yetkazuvchi" },
            { key: "items", label: "Pozitsiya", align: "center" },
            { key: "total", label: "Summa", align: "right" },
            { key: "status", label: "Holat" },
          ]}
          rows={purchases.map((p) => ({
            id: <span className="font-medium">{p.id}</span>,
            date: <span className="text-muted">{p.date}</span>,
            supplier: p.supplier,
            items: p.items,
            total: sum(p.total),
            status: <Badge tone={p.status === "Qabul qilingan" ? "success" : "gold"}>{p.status}</Badge>,
          }))}
        />
      </div>
    </>
  );
}
