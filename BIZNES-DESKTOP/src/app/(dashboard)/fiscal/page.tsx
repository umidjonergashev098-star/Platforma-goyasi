"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { fiscalReceipts } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { CheckCircle2, FileText, Landmark, Receipt } from "lucide-react";

const integrations = [
  { name: "Soliq / OFD (fiskal modul)", status: "Ulangan", ok: true },
  { name: "Linko.uz (MXIK, QQS hisobot)", status: "Ulangan", ok: true },
  { name: "REGOS (fiskal printer)", status: "Ulangan", ok: true },
  { name: "1C (buxgalteriya eksport)", status: "Sozlanmoqda", ok: false },
];

export default function FiscalPage() {
  const total = fiscalReceipts.reduce((s, r) => s + r.total, 0);
  const vat = fiscalReceipts.reduce((s, r) => s + r.vat, 0);

  return (
    <>
      <PageHeader title="Soliq / Fiskal" subtitle="Fiskal cheklar, QQS va integratsiyalar" />
      <StatTiles
        cols={3}
        items={[
          { label: "Bugungi fiskal aylanma", value: sum(total), icon: Receipt, tone: "gold" },
          { label: "QQS (12%)", value: sum(vat), icon: Landmark, tone: "info" },
          { label: "Cheklar yuborildi", value: `${fiscalReceipts.filter((r) => r.status.includes("yuborilgan")).length}/${fiscalReceipts.length}`, icon: FileText, tone: "success" },
        ]}
      />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Fiskal cheklar</h2>
          <DataTable
            columns={[
              { key: "id", label: "Fiskal №" },
              { key: "time", label: "Vaqt" },
              { key: "total", label: "Summa", align: "right" },
              { key: "vat", label: "QQS", align: "right" },
              { key: "status", label: "Holat" },
            ]}
            rows={fiscalReceipts.map((r) => ({
              id: <span className="font-medium">{r.id}</span>,
              time: <span className="text-muted">{r.time}</span>,
              total: sum(r.total),
              vat: <span className="text-muted">{sum(r.vat)}</span>,
              status: <Badge tone={r.status.includes("yuborilgan") ? "success" : "gold"}>{r.status}</Badge>,
            }))}
          />
        </div>

        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Integratsiyalar</h2>
          <div className="space-y-3">
            {integrations.map((i) => (
              <div key={i.name} className="flex items-center justify-between rounded-xl bg-surface px-3 py-2.5">
                <span className="text-sm">{i.name}</span>
                {i.ok ? (
                  <span className="flex items-center gap-1 text-xs text-success">
                    <CheckCircle2 size={14} /> {i.status}
                  </span>
                ) : (
                  <span className="text-xs text-muted">{i.status}</span>
                )}
              </div>
            ))}
          </div>
        </NeuCard>
      </div>
    </>
  );
}
