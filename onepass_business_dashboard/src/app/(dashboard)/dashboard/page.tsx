import { KpiCard } from "@/components/dashboard/KpiCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { kpis, notifications, recentActivity, revenueSeries } from "@/data/mock";
import { groupNumber, sum } from "@/lib/format";
import { Megaphone, TrendingUp, Users, Wallet } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Asosiy" subtitle="Bugungi ko'rsatkichlar va faoliyat" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Bugungi tashriflar" value={`${kpis.todayVisits}`} icon={Users} delta="+12%" />
        <KpiCard label="Haftalik daromad" value={sum(kpis.weeklyRevenue)} icon={Wallet} delta="+8%" />
        <KpiCard label="Aktiv mijozlar" value={groupNumber(kpis.activeCustomers)} icon={TrendingUp} delta="+3%" />
        <KpiCard label="Aktiv aksiyalar" value={`${kpis.activePromotions}`} icon={Megaphone} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <NeuCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Haftalik daromad</h2>
            <Badge tone="gold">So'nggi 7 kun</Badge>
          </div>
          <RevenueChart data={revenueSeries} />
        </NeuCard>

        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Bildirishnomalar</h2>
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="rounded-xl bg-surface p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{n.title}</span>
                  {n.unread && <span className="h-2 w-2 rounded-full bg-gold" />}
                </div>
                <p className="mt-1 text-xs text-muted">{n.body}</p>
                <p className="mt-1 text-[11px] text-muted/70">{n.time}</p>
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
              {recentActivity.map((a) => (
                <tr key={a.id} className="border-t border-border">
                  <td className="py-3">{a.customer}</td>
                  <td className="py-3">{sum(a.amount)}</td>
                  <td className="py-3 text-success">-{sum(a.discount)}</td>
                  <td className="py-3">
                    <Badge tone={a.paymentType === "Karta" ? "info" : a.paymentType === "QR" ? "gold" : "muted"}>
                      {a.paymentType}
                    </Badge>
                  </td>
                  <td className="py-3 text-right text-muted">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NeuCard>
    </>
  );
}
