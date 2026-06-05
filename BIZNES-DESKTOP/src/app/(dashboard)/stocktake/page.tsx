"use client";

import { DataTable } from "@/components/erp/DataTable";
import { StatTiles } from "@/components/erp/StatTiles";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { stocktakeLines, stocktakes } from "@/lib/erp-mock";
import { ClipboardCheck, ClipboardList, Plus, TriangleAlert } from "lucide-react";

function diffBadge(diff: number) {
  if (diff === 0) return <Badge tone="muted">0</Badge>;
  return diff > 0 ? <Badge tone="success">+{diff}</Badge> : <Badge tone="danger">{diff}</Badge>;
}

export default function StocktakePage() {
  return (
    <>
      <PageHeader
        title="Inventarizatsiya"
        subtitle="Real qoldiqni sanab, farqni avtomatik korrektirovka qilish"
        action={
          <Button>
            <Plus size={16} /> Yangi inventarizatsiya
          </Button>
        }
      />
      <StatTiles
        cols={3}
        items={[
          { label: "Jami inventarizatsiyalar", value: `${stocktakes.length}`, icon: ClipboardList },
          { label: "Oxirgi farq (kamomad)", value: "-3 birlik", icon: TriangleAlert, tone: "danger" },
          { label: "Yakunlangan", value: `${stocktakes.filter((s) => s.status === "done").length}`, icon: ClipboardCheck, tone: "success" },
        ]}
      />

      <div className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">Inventarizatsiyalar tarixi</h2>
        <DataTable
          columns={[
            { key: "id", label: "Hujjat" },
            { key: "date", label: "Sana" },
            { key: "responsible", label: "Mas'ul" },
            { key: "items", label: "Pozitsiya", align: "center" },
            { key: "diff", label: "Farq", align: "center" },
            { key: "status", label: "Holat", align: "center" },
          ]}
          rows={stocktakes.map((s) => ({
            id: <span className="font-medium">{s.id}</span>,
            date: <span className="text-muted">{s.date}</span>,
            responsible: s.responsible,
            items: s.items,
            diff: diffBadge(s.diff),
            status: s.status === "draft" ? <Badge tone="gold">Qoralama</Badge> : <Badge tone="success">Yakunlangan</Badge>,
          }))}
        />
      </div>

      <NeuCard className="mt-5">
        <h2 className="mb-4 text-lg font-semibold">INV-014 — joriy sanash (qoralama)</h2>
        <DataTable
          columns={[
            { key: "name", label: "Mahsulot" },
            { key: "unit", label: "Birlik" },
            { key: "system", label: "Tizimda", align: "right" },
            { key: "real", label: "Aslida", align: "right" },
            { key: "diff", label: "Farq", align: "center" },
          ]}
          rows={stocktakeLines.map((l) => ({
            name: <span className="font-medium">{l.name}</span>,
            unit: <span className="text-muted">{l.unit}</span>,
            system: l.system,
            real: l.real,
            diff: diffBadge(l.diff),
          }))}
        />
        <div className="mt-4 flex gap-3">
          <Button>Tasdiqlash va korrektirovka</Button>
          <Button variant="ghost">Bekor qilish</Button>
        </div>
      </NeuCard>
    </>
  );
}
