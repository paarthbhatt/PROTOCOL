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
  nodeId: string | null;
  onSelect: (id: string) => void;
}) {
  const node: KGNode | undefined = nodeId ? getNode(nodeId) : undefined;

  if (!node) {
    return <NodePicker onSelect={onSelect} />;
  }

  const neighbors = neighborsOf(node.id);
  const meta = categoryMeta(node.category);

  return (
    <div className="h-full w-full overflow-y-auto p-5 sm:p-6">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: meta.color, backgroundColor: `${meta.color}1a`, border: `1px solid ${meta.color}55` }}
          >
            {meta.label}
          </span>
          <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-text-secondary">
            {node.kind.replace(/-/g, " ")}
          </span>
          {node.severity && <SeverityBadge level={node.severity} />}
          {node.emerged && (
            <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-text-dim">
              emerged {node.emerged}
            </span>
          )}
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold uppercase leading-tight text-text-primary sm:text-3xl">
          {node.title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">{node.summary}</p>

        {node.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {node.tags.map((t) => (
              <span key={t} className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-text-dim">
                #{t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <InfoBlock icon={AlertTriangle} title="Causes" items={node.causes ?? []} tone="danger" />
          <InfoBlock icon={Eye} title="Indicators" items={node.indicators ?? []} />
        </div>

        {node.realWorldExamples && node.realWorldExamples.length > 0 && (
          <div className="mt-4">
            <InfoBlock icon={AlertTriangle} title="Real-World Examples" items={node.realWorldExamples} tone="danger" />
          </div>
        )}

        {node.payloads && node.payloads.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
              <Wrench className="h-3.5 w-3.5" />
              Payloads
            </h3>
            <div className="space-y-3">
              {node.payloads.map((p) => (
                <div key={p.label} className="glass-panel rounded-xl p-4 font-mono text-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-text-dim uppercase tracking-widest text-[10px]">{p.label}</span>
                    <CopyButton text={p.code} />
                  </div>
                  <code className="block overflow-x-auto whitespace-pre text-signal/90">{p.code}</code>
                </div>
              ))}
            </div>
          </div>
        )}

        {node.toolsUsed && node.toolsUsed.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim">Tools:</span>
            {node.toolsUsed.map((t) => (
              <span key={t} className="rounded border border-hairline bg-surface/40 px-2 py-0.5 font-mono text-[11px] text-text-secondary">
                {t}
              </span>
            ))}
          </div>
        )}

        {node.mitigations && node.mitigations.length > 0 && (
          <div className="mt-6">
            <InfoBlock icon={ShieldCheck} title="Mitigations" items={node.mitigations} />
          </div>
        )}

        {node.refs && node.refs.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">References</h3>
            <div className="space-y-1.5">
              {node.refs.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-signal"
                >
                  <ExternalLink className="h-3 w-3 shrink-0" />
                  {r.label}
                </a>
              ))}
            </div>
          </div>
        )}

        {neighbors.length > 0 && (
          <div className="mt-6 border-t border-hairline pt-5">
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
              Connected concepts ({neighbors.length})
            </h3>
            <div className="grid gap-1 sm:grid-cols-2">
              {neighbors.map(({ node: n, edge }) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onSelect(n.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-md border border-transparent px-2 py-1.5 text-left transition-colors hover:border-hairline hover:bg-void/40 cursor-pointer"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: categoryMeta(n.category).color }} />
                    <span className="truncate font-mono text-xs text-text-secondary">{n.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-text-dim">
                    {RELATION_LABEL[edge.relation] ?? edge.relation}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
