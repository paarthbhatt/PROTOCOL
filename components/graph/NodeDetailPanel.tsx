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
