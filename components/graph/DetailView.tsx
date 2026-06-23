"use client";

import { useState } from "react";
import { ExternalLink, ArrowUpRight, Search, AlertTriangle, Wrench, ShieldCheck, Eye, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { KGNode } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";
import { getNode, neighborsOf, nodes as allNodes } from "@/lib/graph";
import { SeverityBadge, CopyButton } from "@/components/ui/primitives";

const RELATION_LABEL: Record<string, string> = {
  causes: "causes",
  "mitigated-by": "mitigated by",
  "detected-by": "detected by",
  "related-to": "related to",
  "part-of": "part of",
  requires: "requires",
  enables: "enables",
  "maps-to": "maps to",
};

function InfoBlock({ icon: Icon, title, items, tone }: { icon: typeof AlertTriangle; title: string; items: string[]; tone?: "danger" | "signal" }) {
  if (items.length === 0) return null;
  return (
    <div className="glass-panel rounded-xl p-5">
      <h3
        className={cn(
          "mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em]",
          tone === "danger" ? "text-danger" : "text-cyan",
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
            <span className={cn("mt-1.5 h-1 w-1 shrink-0 rounded-full", tone === "danger" ? "bg-danger" : "bg-signal")} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function NodePicker({ onSelect }: { onSelect: (id: string) => void }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const results = query
    ? allNodes.filter((n) => n.title.toLowerCase().includes(query)).slice(0, 30)
    : allNodes.slice(0, 30);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <BookOpen className="h-8 w-8 text-text-dim" />
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-dim">
        Pick a node for its full profile
      </p>
      <div className="relative mt-5 w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search nodes..."
          className="w-full rounded-lg border border-hairline bg-surface/60 py-2.5 pl-10 pr-3 font-mono text-sm text-text-primary placeholder:text-text-dim focus:border-signal/50 focus:outline-none"
        />
      </div>
      <div className="mt-4 max-h-64 w-full max-w-sm space-y-1 overflow-y-auto text-left">
        {results.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect(n.id)}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left font-mono text-xs text-text-secondary transition-colors hover:bg-signal/10 hover:text-signal cursor-pointer"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: categoryMeta(n.category).color }} />
            {n.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function DetailView({
  nodeId,
  onSelect,
}: {
