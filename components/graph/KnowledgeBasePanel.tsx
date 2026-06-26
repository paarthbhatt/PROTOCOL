"use client";

import { ExternalLink, Library } from "lucide-react";
import { nodes as allNodes } from "@/lib/graph";
import { CATEGORIES, categoryMeta } from "@/lib/graph/schema";
import { GlassCard } from "@/components/ui/primitives";

export default function KnowledgeBasePanel() {
  const grouped = CATEGORIES.map((c) => {
    const seen = new Map<string, { label: string; url: string; nodeTitle: string }>();
    for (const n of allNodes) {
      if (n.category !== c.id || !n.refs) continue;
      for (const r of n.refs) {
        if (!seen.has(r.url)) seen.set(r.url, { ...r, nodeTitle: n.title });
      }
    }
    return { ...c, refs: [...seen.values()] };
  }).filter((c) => c.refs.length > 0);

  const total = grouped.reduce((sum, c) => sum + c.refs.length, 0);

  return (
    <div>
      <p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-dim">
        <Library className="h-4 w-4" />
        {total} references across {grouped.length} domains — every link points to a real, stable source
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {grouped.map((c) => (
          <GlassCard key={c.id} className="h-full">
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest"
              style={{ color: c.color, backgroundColor: `${c.color}1a` }}
            >
              {c.label}
            </span>
            <div className="mt-3 space-y-2">
              {c.refs.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-1.5 font-mono text-xs text-text-secondary hover:text-signal"
                >
                  <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" style={{ color: categoryMeta(c.id).color }} />
                  <span>
                    {r.label}
                    <span className="block text-[10px] text-text-dim">via {r.nodeTitle}</span>
                  </span>
                </a>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
