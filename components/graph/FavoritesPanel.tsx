"use client";

import { Star, ExternalLink } from "lucide-react";
import { getNode } from "@/lib/graph";
import { categoryMeta } from "@/lib/graph/schema";
import { SeverityBadge, GlassCard } from "@/components/ui/primitives";

export default function FavoritesPanel({
  favoriteIds,
  onSelect,
  onToggleFavorite,
}: {
  favoriteIds: string[];
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const nodes = favoriteIds.map((id) => getNode(id)).filter((n): n is NonNullable<typeof n> => Boolean(n));

  if (nodes.length === 0) {
    return (
      <div className="glass-panel flex h-full min-h-[400px] flex-col items-center justify-center rounded-xl p-8 text-center">
        <Star className="h-8 w-8 text-text-dim" />
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-dim">
          No favorites yet
        </p>
        <p className="mt-1 max-w-xs text-sm text-text-secondary">
          Star a node from its detail panel to save it here for quick reference.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((n) => (
        <GlassCard key={n.id} hoverTilt className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest"
              style={{ color: categoryMeta(n.category).color, backgroundColor: `${categoryMeta(n.category).color}1a` }}
            >
              {categoryMeta(n.category).label}
            </span>
            <button
              type="button"
              aria-label="Remove from favorites"
              onClick={() => onToggleFavorite(n.id)}
              className="text-signal hover:text-danger cursor-pointer"
            >
              <Star className="h-4 w-4 fill-current" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onSelect(n.id)}
            className="mt-3 flex items-center gap-1.5 text-left font-display text-sm font-bold uppercase text-text-primary hover:text-signal cursor-pointer"
          >
            {n.title}
            <ExternalLink className="h-3 w-3 shrink-0" />
          </button>
          <p className="mt-2 text-xs text-text-secondary leading-relaxed">{n.summary}</p>
          {n.severity && (
            <div className="mt-3">
              <SeverityBadge level={n.severity} />
            </div>
          )}
        </GlassCard>
      ))}
    </div>
  );
}
