"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowUpRight, Star, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { KGNode } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";
import { getNode, neighborsOf } from "@/lib/graph";
import { SeverityBadge } from "@/components/ui/primitives";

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

export default function NodeDetailPanel({
  nodeId,
  onClose,
  onNavigate,
  onOpenDetail,
  isFavorite,
  onToggleFavorite,
}: {
  nodeId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenDetail?: (id: string) => void;
  isFavorite?: (id: string) => boolean;
  onToggleFavorite?: (id: string) => void;
}) {
  const node: KGNode | undefined = nodeId ? getNode(nodeId) : undefined;
  const neighbors = nodeId ? neighborsOf(nodeId) : [];
  const hasRichProfile = Boolean(
    node && (node.causes?.length || node.indicators?.length || node.payloads?.length || node.mitigations?.length || node.realWorldExamples?.length),
  );
  const favored = node && isFavorite ? isFavorite(node.id) : false;

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          key={node.id}
          initial={{ x: 32, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 32, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel box-glow-green relative flex h-full w-full flex-col overflow-y-auto rounded-xl p-6"
        >
          <div className="absolute right-4 top-4 flex items-center gap-3">
            {onToggleFavorite && (
              <button
                type="button"
                aria-label={favored ? "Remove from favorites" : "Add to favorites"}
                onClick={() => onToggleFavorite(node.id)}
                className={cn("cursor-pointer", favored ? "text-signal" : "text-text-dim hover:text-signal")}
              >
                <Star className={cn("h-4 w-4", favored && "fill-current")} />
              </button>
            )}
            <button
              type="button"
              aria-label="Close detail panel"
              onClick={onClose}
              className="text-text-dim hover:text-signal cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pr-16">
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
              style={{
                color: categoryMeta(node.category).color,
                backgroundColor: `${categoryMeta(node.category).color}1a`,
                border: `1px solid ${categoryMeta(node.category).color}55`,
              }}
            >
              {categoryMeta(node.category).label}
            </span>
            <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              {node.kind.replace(/-/g, " ")}
            </span>
            {node.severity && <SeverityBadge level={node.severity} />}
          </div>

          <h2 className="mt-4 font-display text-xl font-bold uppercase leading-tight text-text-primary sm:text-2xl">
            {node.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{node.summary}</p>

          {hasRichProfile && onOpenDetail && (
            <button
              type="button"
              onClick={() => onOpenDetail(node.id)}
              className="mt-3 flex items-center gap-1.5 font-mono text-xs text-cyan hover:text-glow-cyan cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              View full profile (payloads, mitigations, examples)
              <ArrowUpRight className="h-3 w-3" />
            </button>
          )}

          {node.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {node.tags.map((t) => (
                <span
                  key={t}
                  className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-text-dim"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

          {node.refs && node.refs.length > 0 && (
            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
                References
              </h3>
              <div className="mt-2 space-y-1.5">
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
            <div className="mt-6 flex-1">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
                Connected concepts ({neighbors.length})
              </h3>
              <div className="mt-2 space-y-1">
                {neighbors.map(({ node: n, edge }) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onNavigate(n.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-md border border-transparent px-2 py-1.5 text-left transition-colors hover:border-hairline hover:bg-void/40 cursor-pointer",
                    )}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: categoryMeta(n.category).color }}
                      />
                      <span className="truncate font-mono text-xs text-text-secondary">
                        {n.title}
                      </span>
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
