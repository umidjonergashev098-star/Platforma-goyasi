"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function TopProductsChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 20, right: 16 }}>
          <XAxis type="number" stroke="#9E9E9E" tickLine={false} axisLine={false} fontSize={11} />
          <YAxis
            type="category"
            dataKey="name"
            stroke="#9E9E9E"
            tickLine={false}
            axisLine={false}
            fontSize={12}
            width={110}
          />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
            contentStyle={{ background: "#2D2D2D", border: "1px solid #353535", borderRadius: 12, color: "#fff" }}
          />
          <Bar dataKey="value" fill="#C9A84C" radius={[0, 8, 8, 0]} barSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SegmentsChart({
  data,
}: {
  data: { name: string; value: number; color: string }[];
}) {
  return (
    <div className="flex items-center gap-6">
      <div className="h-48 w-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={48} outerRadius={80} paddingAngle={2}>
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: "#2D2D2D", border: "1px solid #353535", borderRadius: 12, color: "#fff" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-sm">
            <span className="h-3 w-3 rounded" style={{ background: d.color }} />
            <span className="text-muted">{d.name}</span>
            <span className="font-semibold">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
