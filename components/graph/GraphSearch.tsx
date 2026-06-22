"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORIES, type NodeCategory } from "@/lib/graph/schema";

export default function GraphSearch({
  query,
  onQueryChange,
  activeCategories,
  onToggleCategory,
  onClearCategories,
  resultCount,
}: {
  query: string;
  onQueryChange: (q: string) => void;
  activeCategories: Set<NodeCategory>;
  onToggleCategory: (c: NodeCategory) => void;
  onClearCategories: () => void;
  resultCount: number;
}) {
  const filtering = activeCategories.size > 0;

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search concepts, techniques, tools..."
          className="w-full rounded-lg border border-hairline bg-surface/60 py-2.5 pl-10 pr-10 font-mono text-sm text-text-primary placeholder:text-text-dim focus:border-signal/50 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onQueryChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dim hover:text-signal cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((c) => {
          const isActive = activeCategories.has(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onToggleCategory(c.id)}
              aria-pressed={isActive}
              style={
                isActive
                  ? { borderColor: c.color, color: c.color, backgroundColor: `${c.color}1a` }
                  : undefined
              }
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer",
                !isActive && "border-hairline text-text-secondary hover:border-border-strong",
              )}
            >
              {c.label}
            </button>
          );
        })}
        {filtering && (
          <button
            type="button"
            onClick={onClearCategories}
            className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-dim hover:text-signal cursor-pointer"
          >
            Clear filters
          </button>
        )}
        <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-text-dim">
          {resultCount} node{resultCount === 1 ? "" : "s"}
        </span>
      </div>
    </div>
  );
}
