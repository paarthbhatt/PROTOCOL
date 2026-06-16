import type { Metadata } from "next";
import { CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { Section, GlassCard, RevealOnView, CopyButton } from "@/components/ui/primitives";
import {
  platforms,
  selfFilterCriteria,
  roadmapWeeks,
  dayOneTargets,
  mistakesSafe,
  mistakesFatal,
  reconPipeline,
  reportTemplate,
} from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Roadmap // PROTOCOL",
  description: "The 30-day bug bounty operating plan â€” platforms, self-filtering criteria, and a week-by-week execution timeline.",
};

const competitionColor: Record<string, string> = {
  low: "text-signal border-signal/40 bg-signal/10",
  medium: "text-warning border-warning/40 bg-warning/10",
  high: "text-danger border-danger/40 bg-danger/10",
};

export default function RoadmapPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan text-glow-cyan mb-4">
            Operating Plan
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-text-primary text-glow-green">
            The 30-Day Bug Bounty Plan
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-text-secondary leading-relaxed">
            Straight into the thick of it. VDPs first for reps, self-filtered live targets
            every week, and a report format that gets triaged fast.
          </p>
        </div>
      </section>

      {/* --------------------------- Platforms --------------------------- */}
      <Section eyebrow="Where to start" title="Platform priority order">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <RevealOnView key={p.name} delay={i * 0.05}>
              <GlassCard hoverTilt className="h-full">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold uppercase text-text-primary">
                    {i + 1}. {p.name}
                  </h3>
                  <span
                    className={cn(
                      "rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest",
                      competitionColor[p.competition],
                    )}
                  >
                    {p.competition} comp.
                  </span>
                </div>
                <p className="mt-3 text-sm text-text-secondary leading-relaxed">{p.note}</p>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ------------------------ Self-filter criteria ------------------------ */}
      <Section
        eyebrow="Run this every week"
        title="Self-filtering for low competition"
        subtitle="Don't rely on a fixed target list â€” programs open, close, and shift scope constantly. Filter live using these signals, in order."
      >
        <GlassCard glow="cyan">
          <ol className="space-y-4">
            {selfFilterCriteria.map((c, i) => (
