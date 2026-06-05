"use client";

import { KpiCard } from "@/components/dashboard/KpiCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { Badge } from "@/components/ui/Badge";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { businessApi, mock } from "@/lib/data";
import { displayTime, groupNumber, sum } from "@/lib/format";
import { useApiData } from "@/lib/useApiData";
import { Megaphone, TrendingUp, Users, Wallet } from "lucide-react";

export default function DashboardPage() {
  const { data, loading } = useApiData(() => businessApi.overview(), mock.overview);

  return (
    <>
      <PageHeader title="Asosiy" subtitle="Bugungi ko'rsatkichlar va faoliyat" />

      {loading || !data ? (
        <Loading />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard label="Bugungi tashriflar" value={`${data.kpis.todayVisits}`} icon={Users} />
            <KpiCard label="Haftalik daromad" value={sum(data.kpis.weeklyRevenue)} icon={Wallet} />
            <KpiCard label="Aktiv mijozlar" value={groupNumber(data.kpis.activeCustomers)} icon={TrendingUp} />
            <KpiCard label="Aktiv aksiyalar" value={`${data.kpis.activePromotions}`} icon={Megaphone} />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <NeuCard className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Haftalik daromad</h2>
                <Badge tone="gold">So'nggi 7 kun</Badge>
              </div>
              <RevenueChart data={data.revenueSeries} />
            </NeuCard>

            <NeuCard>
              <h2 className="mb-4 text-lg font-semibold">Bildirishnomalar</h2>
              <div className="space-y-3">
                {data.notifications.length === 0 && (
                  <p className="text-sm text-muted">Bildirishnoma yo'q</p>
                )}
                {data.notifications.map((n) => (
                  <div key={n.id} className="rounded-xl bg-surface p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{n.title}</span>
                      {n.unread && <span className="h-2 w-2 rounded-full bg-gold" />}
                    </div>
                    <p className="mt-1 text-xs text-muted">{n.body}</p>
                    <p className="mt-1 text-[11px] text-muted/70">{displayTime(n.time)}</p>
                  </div>
                ))}
              </div>
            </NeuCard>
          </div>

          <NeuCard className="mt-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Oxirgi faoliyat</h2>
              <span className="text-xs text-muted">Real-time</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="text-left text-xs text-muted">
                    <th className="pb-3 font-medium">Mijoz</th>
                    <th className="pb-3 font-medium">Summa</th>
                    <th className="pb-3 font-medium">Chegirma</th>
                    <th className="pb-3 font-medium">To'lov</th>
                    <th className="pb-3 text-right font-medium">Vaqt</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentActivity.map((a) => (
                    <tr key={a.id} className="border-t border-border">
                      <td className="py-3">{a.customer}</td>
                      <td className="py-3">{sum(a.amount)}</td>
                      <td className="py-3 text-success">-{sum(a.discount)}</td>
                      <td className="py-3">
                        <Badge tone={a.paymentType === "Karta" ? "info" : a.paymentType === "QR" ? "gold" : "muted"}>
                          {a.paymentType}
                        </Badge>
                      </td>
                      <td className="py-3 text-right text-muted">{displayTime(a.time)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </NeuCard>
        </>
      )}
    </>
  );
}
