"use client";

import { BarChart3, Link2 } from "lucide-react";
import { nodes as allNodes, edges as allEdges, degreeOf } from "@/lib/graph";
import { CATEGORIES } from "@/lib/graph/schema";
import { GlassCard, StatCallout } from "@/components/ui/primitives";

export default function StatsPanel({ onSelect }: { onSelect: (id: string) => void }) {
  const byCategory = CATEGORIES.map((c) => ({
    ...c,
    count: allNodes.filter((n) => n.category === c.id).length,
  })).sort((a, b) => b.count - a.count);

  const maxCount = Math.max(...byCategory.map((c) => c.count), 1);

  const topConnected = [...allNodes]
    .map((n) => ({ node: n, degree: degreeOf(n.id) }))
    .sort((a, b) => b.degree - a.degree)
    .slice(0, 10);

  const enrichedCount = allNodes.filter((n) => n.mitigations && n.mitigations.length > 0).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCallout value={String(allNodes.length)} label="Total nodes" />
        <StatCallout value={String(allEdges.length)} label="Total edges" />
        <StatCallout value={String(CATEGORIES.length)} label="Domains" />
        <StatCallout value={String(enrichedCount)} label="Deep-dive profiles" />
      </div>

      <GlassCard>
        <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
          <BarChart3 className="h-3.5 w-3.5" />
          Nodes per domain
        </h3>
        <div className="space-y-2.5">
          {byCategory.map((c) => (
            <div key={c.id} className="flex items-center gap-3">
              <span className="w-32 shrink-0 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                {c.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(c.count / maxCount) * 100}%`, backgroundColor: c.color }}
                />
              </div>
              <span className="w-6 shrink-0 text-right font-mono text-[11px] text-text-dim">{c.count}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard glow="cyan">
        <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
          <Link2 className="h-3.5 w-3.5" />
          Most-connected concepts
        </h3>
        <div className="space-y-1">
          {topConnected.map(({ node, degree }, i) => (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelect(node.id)}
              className="flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-signal/10 cursor-pointer"
            >
              <span className="font-mono text-[10px] text-text-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 truncate font-mono text-xs text-text-secondary">{node.title}</span>
              <span className="font-mono text-[10px] text-signal">{degree}</span>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
