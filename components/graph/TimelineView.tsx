"use client";

import { cn } from "@/lib/utils";
import type { KGNode } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";

export default function TimelineView({
  nodes,
  onSelect,
  selectedId,
}: {
  nodes: KGNode[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const dated = nodes
    .filter((n): n is KGNode & { emerged: number } => n.emerged != null)
    .sort((a, b) => a.emerged - b.emerged);
  const undated = nodes.filter((n) => n.emerged == null);

  const byYear = new Map<number, KGNode[]>();
  for (const n of dated) {
    const list = byYear.get(n.emerged) ?? [];
    list.push(n);
    byYear.set(n.emerged, list);
  }
  const years = [...byYear.keys()].sort((a, b) => a - b);

  return (
    <div className="h-full w-full overflow-auto p-4">
      {years.length === 0 ? (
        <p className="p-6 text-center font-mono text-xs text-text-dim">No dated nodes match the current filter.</p>
      ) : (
        <div className="relative border-l-2 border-signal-dim/40 pl-8">
          {years.map((year) => (
            <div key={year} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[41px] top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-signal bg-void">
                <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
              </span>
              <span className="font-display text-lg font-black text-signal/70">{year}</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {(byYear.get(year) ?? []).map((n) => {
                  const isSelected = n.id === selectedId;
                  const color = categoryMeta(n.category).color;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onSelect(n.id)}
                      className={cn(
                        "rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer",
                        isSelected ? "border-signal/60 bg-signal/10 text-signal" : "border-hairline bg-surface/40 hover:border-border-strong",
                      )}
                      style={!isSelected ? { color } : undefined}
                    >
                      {n.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {undated.length > 0 && (
        <div className="mt-8 border-t border-hairline pt-4">
          <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-text-dim">
            Undated ({undated.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {undated.map((n) => {
              const isSelected = n.id === selectedId;
              const color = categoryMeta(n.category).color;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onSelect(n.id)}
                  className={cn(
                    "rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer",
                    isSelected ? "border-signal/60 bg-signal/10 text-signal" : "border-hairline bg-surface/40 hover:border-border-strong",
                  )}
                  style={!isSelected ? { color } : undefined}
                >
                  {n.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
