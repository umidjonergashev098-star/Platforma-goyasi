"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { recipes } from "@/lib/erp-mock";
import { sum } from "@/lib/format";
import { ChefHat, Plus } from "lucide-react";

export default function RecipesPage() {
  return (
    <>
      <PageHeader
        title="Texnologik karta (kalkulyatsiya)"
        subtitle="Taom retsepti — sotuvda xomashyo avtomatik hisobdan chiqadi"
        action={
          <Button>
            <Plus size={16} /> Yangi retsept
          </Button>
        }
      />

      <div className="rounded-xl bg-gold/10 px-4 py-3 text-sm text-gold-light">
        💡 Har sotuvda retseptdagi xomashyo (qahva, sut...) ombordan avtomatik spisaniye qilinadi — cafe/restoran/novvoyxona uchun.
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {recipes.map((r) => {
          const margin = Math.round(((r.price - r.cost) / r.price) * 100);
          return (
            <NeuCard key={r.id}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                    <ChefHat size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">{r.name}</h3>
                    <p className="text-xs text-muted">Chiqish: {r.output}</p>
                  </div>
                </div>
                <Badge tone="success">Margin {margin}%</Badge>
              </div>

              <div className="mt-4 space-y-2">
                {r.ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-sm">
                    <span>{ing.name}</span>
                    <span className="text-muted">
                      {ing.qty} · {sum(ing.cost)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
                <span className="text-muted">Tannarx: <b className="text-white">{sum(r.cost)}</b></span>
                <span className="text-muted">Narx: <b className="text-gold">{sum(r.price)}</b></span>
              </div>
            </NeuCard>
          );
        })}
      </div>
    </>
  );
}
