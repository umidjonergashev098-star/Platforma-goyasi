import { NeuCard } from "@/components/ui/NeuCard";
import type { ReactNode } from "react";

export interface Column {
  key: string;
  label: string;
  align?: "right" | "center";
}

export function DataTable({
  columns,
  rows,
  empty = "Ma'lumot yo'q",
  minWidth = 640,
}: {
  columns: Column[];
  rows: Record<string, ReactNode>[];
  empty?: string;
  minWidth?: number;
}) {
  return (
    <NeuCard>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{ minWidth }}>
          <thead>
            <tr className="text-left text-xs text-muted">
              {columns.map((c) => (
                <th
                  key={c.key}
                  className={`pb-3 font-medium ${c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : ""}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-border">
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`py-3 ${c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : ""}`}
                  >
                    {row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="py-8 text-center text-muted">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </NeuCard>
  );
}
