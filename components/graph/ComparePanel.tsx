"use client";

import { useState, type ReactNode } from "react";
import { GitCompare, Search, X } from "lucide-react";
import { nodes as allNodes } from "@/lib/graph";
import { categoryMeta } from "@/lib/graph/schema";
import type { KGNode } from "@/lib/graph/schema";
import { SeverityBadge } from "@/components/ui/primitives";

function NodeSlotPicker({ onPick }: { onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const results = query ? allNodes.filter((n) => n.title.toLowerCase().includes(query)).slice(0, 20) : [];

  return (
    <div className="glass-panel flex h-full min-h-[380px] flex-col items-center justify-center rounded-xl p-6">
      <GitCompare className="h-7 w-7 text-text-dim" />
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-dim">Pick a node</p>
      <div className="relative mt-4 w-full max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-lg border border-hairline bg-surface/60 py-2 pl-9 pr-3 font-mono text-xs text-text-primary placeholder:text-text-dim focus:border-signal/50 focus:outline-none"
        />
      </div>
      {results.length > 0 && (
        <div className="mt-2 max-h-48 w-full max-w-xs space-y-1 overflow-y-auto">
          {results.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => onPick(n.id)}
              className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-mono text-xs text-text-secondary hover:bg-signal/10 hover:text-signal cursor-pointer"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: categoryMeta(n.category).color }} />
              {n.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function CompareCard({ node, onClear }: { node: KGNode; onClear: () => void }) {
  const meta = categoryMeta(node.category);
  const rows: { label: string; value: ReactNode }[] = [
    { label: "Category", value: <span style={{ color: meta.color }}>{meta.label}</span> },
    { label: "Kind", value: node.kind.replace(/-/g, " ") },
    { label: "Severity", value: node.severity ? <SeverityBadge level={node.severity} /> : "—" },
    { label: "Tags", value: node.tags.join(", ") || "—" },
    { label: "Causes", value: node.causes?.join("; ") || "—" },
    { label: "Mitigations", value: node.mitigations?.join("; ") || "—" },
  ];

  return (
    <div className="glass-panel relative h-full rounded-xl p-5">
      <button
        type="button"
        aria-label="Clear"
        onClick={onClear}
        className="absolute right-3 top-3 text-text-dim hover:text-danger cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
      <h3 className="pr-6 font-display text-base font-bold uppercase text-text-primary">{node.title}</h3>
      <p className="mt-2 text-xs text-text-secondary leading-relaxed">{node.summary}</p>
      <dl className="mt-4 space-y-3 border-t border-hairline pt-4">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-text-dim">{r.label}</dt>
            <dd className="mt-0.5 text-xs text-text-secondary leading-relaxed">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function ComparePanel() {
  const [idA, setIdA] = useState<string | null>(null);
  const [idB, setIdB] = useState<string | null>(null);
  const nodeA = idA ? allNodes.find((n) => n.id === idA) : undefined;
  const nodeB = idB ? allNodes.find((n) => n.id === idB) : undefined;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {nodeA ? <CompareCard node={nodeA} onClear={() => setIdA(null)} /> : <NodeSlotPicker onPick={setIdA} />}
      {nodeB ? <CompareCard node={nodeB} onClear={() => setIdB(null)} /> : <NodeSlotPicker onPick={setIdB} />}
    </div>
  );
}
