import React from "react";
import { cn } from "@/lib/utils";

export function DashboardSidebar({
  items,
  activeId,
  onSelect,
}: {
  items: { id: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      aria-label="Dashboard navigation"
      className="rounded-2xl border border-dsc-border bg-white p-2 shadow-card space-y-1"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
              active ? "bg-dsc-forest text-white" : "text-dsc-ink hover:bg-dsc-sage/60 hover:text-dsc-forest"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function DataTable({
  headers,
  rows,
  emptyLabel = "No records yet.",
}: {
  headers: string[];
  rows: React.ReactNode[][];
  emptyLabel?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-dsc-border bg-dsc-cream p-8 text-center text-sm text-dsc-muted">
        {emptyLabel}
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-dsc-border bg-white">
      <table className="min-w-full divide-y divide-dsc-border text-sm">
        <thead className="bg-dsc-cream">
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                scope="col"
                className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-dsc-forest"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-dsc-border">
          {rows.map((cells, rIdx) => (
            <tr key={rIdx} className="hover:bg-dsc-cream/50">
              {cells.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-3 text-dsc-ink/90 whitespace-nowrap">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
