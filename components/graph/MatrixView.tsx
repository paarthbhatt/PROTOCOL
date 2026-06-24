"use client";

import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/graph/schema";
import type { KGNode } from "@/lib/graph/schema";

export default function MatrixView({
  nodes,
  onSelect,
  selectedId,
}: {
  nodes: KGNode[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const byCategory = new Map<string, KGNode[]>();
  for (const c of CATEGORIES) byCategory.set(c.id, []);
  for (const n of nodes) {
    const list = byCategory.get(n.category);
    if (list) list.push(n);
  }

  const nonEmpty = CATEGORIES.filter((c) => (byCategory.get(c.id) ?? []).length > 0);

  return (
    <div className="h-full w-full overflow-auto">
      <div
        className="grid gap-3 p-1"
        style={{ gridTemplateColumns: `repeat(${Math.max(nonEmpty.length, 1)}, minmax(180px, 1fr))` }}
      >
        {nonEmpty.map((c) => {
          const items = byCategory.get(c.id) ?? [];
          return (
            <div key={c.id} className="flex flex-col gap-2">
              <div
                className="rounded-md border px-2 py-1.5 text-center font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{ borderColor: `${c.color}55`, color: c.color, backgroundColor: `${c.color}14` }}
              >
                {c.label}
                <span className="ml-1.5 text-text-dim">({items.length})</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {items.map((n) => {
                  const isSelected = n.id === selectedId;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onSelect(n.id)}
                      className={cn(
                        "rounded-md border px-2.5 py-2 text-left font-mono text-[11px] leading-snug transition-colors cursor-pointer",
                        isSelected
                          ? "border-signal/60 bg-signal/10 text-signal"
                          : "border-hairline bg-surface/40 text-text-secondary hover:border-border-strong hover:text-text-primary",
                      )}
                    >
                      {n.title}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
