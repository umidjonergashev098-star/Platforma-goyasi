"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import type { PromotionStatus } from "@/data/mock";
import { businessApi, mock, promoTypeLabel } from "@/lib/data";
import { useApiData } from "@/lib/useApiData";
import { Plus } from "lucide-react";
import Link from "next/link";

const statusMeta: Record<string, { label: string; tone: "success" | "gold" | "danger" | "muted" }> = {
  active: { label: "Aktiv", tone: "success" },
  pending: { label: "Kutilmoqda", tone: "gold" },
  rejected: { label: "Rad etilgan", tone: "danger" },
  ended: { label: "Tugagan", tone: "muted" },
};

export default function PromotionsPage() {
  const { data, loading } = useApiData(() => businessApi.promotions(), mock.promotions);

  return (
    <>
      <PageHeader
        title="Aksiyalar"
        subtitle="Aksiyalarni yarating va holatini kuzating"
        action={
          <Link href="/promotions/new">
            <Button>
              <Plus size={16} /> Yangi aksiya
            </Button>
          </Link>
        }
      />

      {loading || !data ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.map((p) => {
            const meta = statusMeta[p.status as PromotionStatus] ?? statusMeta.pending;
            return (
              <NeuCard key={p.id}>
                <div className="flex items-start justify-between">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <Badge tone={meta.tone}>{meta.label}</Badge>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Badge tone="muted">{promoTypeLabel(p.type)}</Badge>
                  <span className="font-semibold text-gold">-{p.discountPct}%</span>
                </div>
                <p className="mt-3 text-xs text-muted">Muddat: {p.period}</p>
                {p.rejectReason && (
                  <p className="mt-2 rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger">
                    Rad sababi: {p.rejectReason}
                  </p>
                )}
              </NeuCard>
            );
          })}
          {data.length === 0 && <p className="text-sm text-muted">Hali aksiya yo'q</p>}
        </div>
      )}
    </>
  );
}
