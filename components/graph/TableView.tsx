"use client";

import { useState, useMemo } from "react";
import { ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { KGNode } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";
import { SeverityBadge } from "@/components/ui/primitives";

type SortKey = "title" | "category" | "kind" | "severity" | "degree";

const SEVERITY_RANK: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 };

export default function TableView({
  nodes,
  degreeMap,
  onSelect,
  selectedId,
}: {
  nodes: KGNode[];
  degreeMap: Map<string, number>;
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("degree");
  const [sortDesc, setSortDesc] = useState(true);

  const sorted = useMemo(() => {
    const copy = [...nodes];
    copy.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "title":
          cmp = a.title.localeCompare(b.title);
          break;
        case "category":
          cmp = a.category.localeCompare(b.category);
          break;
        case "kind":
          cmp = a.kind.localeCompare(b.kind);
          break;
        case "severity":
          cmp = (SEVERITY_RANK[a.severity ?? ""] ?? 0) - (SEVERITY_RANK[b.severity ?? ""] ?? 0);
          break;
        case "degree":
          cmp = (degreeMap.get(a.id) ?? 0) - (degreeMap.get(b.id) ?? 0);
          break;
      }
      return sortDesc ? -cmp : cmp;
    });
    return copy;
  }, [nodes, sortKey, sortDesc, degreeMap]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDesc((d) => !d);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  }

  const columns: { key: SortKey; label: string }[] = [
    { key: "title", label: "Title" },
    { key: "category", label: "Category" },
    { key: "kind", label: "Kind" },
    { key: "severity", label: "Severity" },
    { key: "degree", label: "Connections" },
  ];

  return (
    <div className="h-full w-full overflow-auto">
      <table className="w-full border-collapse font-mono text-xs">
        <thead className="sticky top-0 bg-void/95 backdrop-blur">
          <tr className="border-b border-hairline">
            {columns.map((col) => (
              <th key={col.key} className="p-2 text-left">
                <button
                  type="button"
                  onClick={() => toggleSort(col.key)}
                  className="flex items-center gap-1 uppercase tracking-widest text-text-secondary hover:text-signal cursor-pointer"
                >
                  {col.label}
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((n) => {
            const isSelected = n.id === selectedId;
            return (
              <tr
                key={n.id}
                onClick={() => onSelect(n.id)}
                className={cn(
                  "cursor-pointer border-b border-hairline/60 transition-colors hover:bg-surface/60",
                  isSelected && "bg-signal/10",
                )}
              >
                <td className="p-2 text-text-primary">{n.title}</td>
                <td className="p-2">
                  <span style={{ color: categoryMeta(n.category).color }}>
                    {categoryMeta(n.category).label}
                  </span>
                </td>
                <td className="p-2 capitalize text-text-secondary">{n.kind.replace(/-/g, " ")}</td>
                <td className="p-2">{n.severity ? <SeverityBadge level={n.severity} /> : <span className="text-text-dim">—</span>}</td>
                <td className="p-2 text-text-secondary">{degreeMap.get(n.id) ?? 0}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {sorted.length === 0 && (
        <p className="p-6 text-center font-mono text-xs text-text-dim">No matching nodes.</p>
      )}
    </div>
  );
}
