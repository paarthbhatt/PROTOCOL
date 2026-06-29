"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe, Network, BrainCircuit, Cloud, Ghost, Landmark, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { questionBank, type InterviewQuestion } from "@/lib/redteam";

const TRACK_ICONS: Record<string, typeof Globe> = {
  web: Globe,
  network: Network,
  ai: BrainCircuit,
  cloud: Cloud,
  darkweb: Ghost,
  gov: Landmark,
  general: Users,
};

function QuestionRow({ id, item, expanded, onToggle }: { id: string; item: InterviewQuestion; expanded: boolean; onToggle: () => void }) {
  if (!item.answer) {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-hairline px-4 py-3">
        <span className="mt-0.5 text-sm text-text-secondary leading-relaxed">{item.q}</span>
        <span className="ml-auto shrink-0 rounded border border-hairline px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-text-dim">
          Practice
        </span>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-hairline">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className={cn(
          "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors cursor-pointer",
          expanded ? "bg-signal/10" : "hover:bg-signal/5",
        )}
      >
        <span className="text-sm text-text-primary leading-relaxed">{item.q}</span>
        <ChevronDown
          className={cn(
            "ml-auto h-4 w-4 shrink-0 text-signal transition-transform duration-300",
            expanded && "rotate-180",
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="border-t border-hairline bg-void/40 px-4 py-3 text-sm leading-relaxed text-text-secondary">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function QuestionBank() {
  const [activeTrack, setActiveTrack] = useState(questionBank[0].id);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const track = questionBank.find((t) => t.id === activeTrack) ?? questionBank[0];

  function toggle(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-1 rounded-lg border border-hairline bg-surface/60 p-1">
        {questionBank.map((t) => {
          const Icon = TRACK_ICONS[t.id] ?? Globe;
          const isActive = t.id === activeTrack;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTrack(t.id)}
              aria-pressed={isActive}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors cursor-pointer",
                isActive
                  ? "bg-signal/15 text-signal box-glow-green"
                  : "text-text-secondary hover:text-signal hover:bg-signal/5",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {track.technical.length > 0 && (
          <div>
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
              Technical ({track.technical.length})
            </h3>
            <div className="space-y-2">
              {track.technical.map((item, i) => {
                const id = `${track.id}-tech-${i}`;
                return (
                  <QuestionRow key={id} id={id} item={item} expanded={expandedIds.has(id)} onToggle={() => toggle(id)} />
                );
              })}
            </div>
          </div>
        )}

        {track.behavioral.length > 0 && (
          <div>
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
              Behavioral ({track.behavioral.length})
            </h3>
            <div className="space-y-2">
              {track.behavioral.map((item, i) => {
                const id = `${track.id}-beh-${i}`;
                return (
                  <QuestionRow key={id} id={id} item={item} expanded={expandedIds.has(id)} onToggle={() => toggle(id)} />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
