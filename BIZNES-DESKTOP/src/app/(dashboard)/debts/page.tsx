"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { PageHeader } from "@/components/ui/PageHeader";
import { creditors, debtors } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function DebtsPage() {
  const totalIn = debtors.reduce((s, d) => s + d.amount, 0);
  const totalOut = creditors.reduce((s, d) => s + d.amount, 0);

  return (
    <>
      <PageHeader title="Qarzlar" subtitle="Debitor (bizga qarzdor) va kreditor (biz qarzdor)" />
      <StatTiles
        cols={2}
        items={[
          { label: "Bizga qarzdor (debitor)", value: sum(totalIn), icon: ArrowDownLeft, tone: "success" },
          { label: "Biz qarzdormiz (kreditor)", value: sum(totalOut), icon: ArrowUpRight, tone: "danger" },
        ]}
      />

      <div className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">Debitorlar (bizga to'laydiganlar)</h2>
        <DataTable
          columns={[
            { key: "name", label: "Nomi" },
            { key: "phone", label: "Telefon" },
            { key: "due", label: "Muddat" },
            { key: "amount", label: "Summa", align: "right" },
          ]}
          rows={debtors.map((d) => ({
            name: <span className="font-medium">{d.name}</span>,
            phone: <span className="text-muted">{d.phone}</span>,
            due: <span className="text-muted">{d.due}</span>,
            amount: <span className="text-success">{sum(d.amount)}</span>,
          }))}
        />
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">Kreditorlar (biz to'laymiz)</h2>
        <DataTable
          columns={[
            { key: "name", label: "Nomi" },
            { key: "phone", label: "Telefon" },
            { key: "due", label: "Muddat" },
            { key: "amount", label: "Summa", align: "right" },
          ]}
          rows={creditors.map((d) => ({
            name: <span className="font-medium">{d.name}</span>,
            phone: <span className="text-muted">{d.phone}</span>,
            due: <span className="text-muted">{d.due}</span>,
            amount: <span className="text-danger">{sum(d.amount)}</span>,
          }))}
        />
      </div>
    </>
  );
}
