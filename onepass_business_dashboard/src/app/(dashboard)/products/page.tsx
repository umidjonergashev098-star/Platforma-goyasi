import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { products } from "@/data/mock";
import { sum } from "@/lib/format";
import { Plus } from "lucide-react";

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Mahsulotlar"
        subtitle="Kassa katalogi — mahsulot va xizmatlar"
        action={
          <Button>
            <Plus size={16} /> Mahsulot qo'shish
          </Button>
        }
      />

      <NeuCard>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="pb-3 font-medium">Nomi</th>
                <th className="pb-3 font-medium">Kategoriya</th>
                <th className="pb-3 font-medium">Narx</th>
                <th className="pb-3 font-medium">Shtrix-kod</th>
                <th className="pb-3 font-medium">Qoldiq</th>
                <th className="pb-3 text-right font-medium">Holat</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="py-3 font-medium">{p.name}</td>
                  <td className="py-3 text-muted">{p.category}</td>
                  <td className="py-3">{sum(p.price)}</td>
                  <td className="py-3 text-muted">{p.barcode}</td>
                  <td className="py-3">
                    {p.stock === 0 ? (
                      <Badge tone="danger">Tugagan</Badge>
                    ) : (
                      <span>{p.stock > 900 ? "∞" : p.stock}</span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    <Badge tone={p.active ? "success" : "muted"}>
                      {p.active ? "Aktiv" : "Nofaol"}
                    </Badge>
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
