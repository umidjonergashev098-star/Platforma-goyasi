"use client";

import { groupNumber } from "@/lib/format";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function CashflowChart({
  data,
}: {
  data: { label: string; revenue: number; expense: number }[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#353535" vertical={false} />
          <XAxis dataKey="label" stroke="#9E9E9E" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis
            stroke="#9E9E9E"
            tickLine={false}
            axisLine={false}
            fontSize={11}
            width={52}
            tickFormatter={(v: number) => `${Math.round(v / 1_000_000)}M`}
          />
          <Tooltip
            contentStyle={{ background: "#2D2D2D", border: "1px solid #353535", borderRadius: 12, color: "#fff" }}
            formatter={(value) => `${groupNumber(Number(value))} so'm`}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar name="Tushum" dataKey="revenue" fill="#C9A84C" radius={[6, 6, 0, 0]} barSize={16} />
          <Bar name="Xarajat" dataKey="expense" fill="#F44336" radius={[6, 6, 0, 0]} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
