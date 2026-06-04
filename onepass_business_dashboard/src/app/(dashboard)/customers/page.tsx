import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { customers } from "@/data/mock";
import { sum } from "@/lib/format";
import { Download } from "lucide-react";

const segmentTone = {
  VIP: "gold",
  Muntazam: "info",
  Yangi: "success",
  Uxlayotgan: "muted",
} as const;

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Mijozlar"
        subtitle="Tashrif buyurgan mijozlar tarixi"
        action={
          <Button variant="outline">
            <Download size={16} /> Eksport (Excel)
          </Button>
        }
      />

      <NeuCard>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="pb-3 font-medium">Mijoz</th>
                <th className="pb-3 font-medium">Telefon</th>
                <th className="pb-3 font-medium">Tashriflar</th>
                <th className="pb-3 font-medium">Jami xarid</th>
                <th className="pb-3 font-medium">Oxirgi tashrif</th>
                <th className="pb-3 text-right font-medium">Segment</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-t border-border">
                  <td className="py-3 font-medium">{c.name}</td>
                  <td className="py-3 text-muted">{c.phone}</td>
                  <td className="py-3">{c.visits}</td>
                  <td className="py-3">{sum(c.totalSpent)}</td>
                  <td className="py-3 text-muted">{c.lastVisit}</td>
                  <td className="py-3 text-right">
                    <Badge tone={segmentTone[c.segment]}>{c.segment}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NeuCard>
    </>
  );
}
