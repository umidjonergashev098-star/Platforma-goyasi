import { SegmentsChart, TopProductsChart } from "@/components/dashboard/StatsCharts";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { customerSegments, topProducts } from "@/data/mock";

export default function StatisticsPage() {
  return (
    <>
      <PageHeader title="Statistika" subtitle="Sotuv va mijozlar tahlili" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Eng ko'p sotilgan (TOP-5)</h2>
          <TopProductsChart data={topProducts} />
        </NeuCard>

        <NeuCard>
          <h2 className="mb-4 text-lg font-semibold">Mijoz segmentlari</h2>
          <SegmentsChart data={customerSegments} />
        </NeuCard>
      </div>
    </>
  );
}
