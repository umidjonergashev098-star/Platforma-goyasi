"use client";

import { SegmentsChart } from "@/components/dashboard/StatsCharts";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { businessApi, mock } from "@/lib/data";
import { useApiData } from "@/lib/useApiData";

export default function StatisticsPage() {
  const { data, loading } = useApiData(() => businessApi.statistics(), mock.statistics);

  return (
    <>
      <PageHeader title="Statistika" subtitle="Mijozlar va to'lovlar tahlili" />

      {loading || !data ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <NeuCard>
            <h2 className="mb-4 text-lg font-semibold">Mijoz segmentlari</h2>
            <SegmentsChart data={data.segments} />
          </NeuCard>

          <NeuCard>
            <h2 className="mb-4 text-lg font-semibold">To'lov turlari bo'yicha</h2>
            <SegmentsChart data={data.payments} />
          </NeuCard>
        </div>
      )}
    </>
  );
}
