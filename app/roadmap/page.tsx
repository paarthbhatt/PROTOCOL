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
  description: "The 30-day bug bounty operating plan — platforms, self-filtering criteria, and a week-by-week execution timeline.",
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
        subtitle="Don't rely on a fixed target list — programs open, close, and shift scope constantly. Filter live using these signals, in order."
      >
        <GlassCard glow="cyan">
          <ol className="space-y-4">
            {selfFilterCriteria.map((c, i) => (
              <RevealOnView key={c} delay={i * 0.05}>
                <li className="flex items-start gap-4">
                  <span className="font-display text-2xl font-black text-cyan/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 text-sm sm:text-base text-text-secondary leading-relaxed">{c}</span>
                </li>
              </RevealOnView>
            ))}
          </ol>
        </GlassCard>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {dayOneTargets.map((t, i) => (
            <RevealOnView key={t.name} delay={i * 0.06}>
              <GlassCard hoverTilt className="h-full">
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-display text-sm font-bold uppercase text-signal hover:text-glow-green"
                >
                  {t.name}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <p className="mt-2 text-xs text-text-secondary leading-relaxed">{t.note}</p>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* --------------------------- Recon pipeline --------------------------- */}
      <Section eyebrow="Run this on every target" title="Recon pipeline">
        <GlassCard glow="green" className="font-mono text-xs sm:text-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-text-dim uppercase tracking-widest text-[10px]">terminal</span>
            <CopyButton text={reconPipeline} />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap text-signal/90 leading-relaxed">
            {reconPipeline}
          </pre>
        </GlassCard>
      </Section>

      {/* ----------------------------- Timeline ----------------------------- */}
      <Section eyebrow="Week by week" title="Execution timeline">
        <div className="relative border-l-2 border-signal-dim/40 pl-8 sm:pl-10">
          {roadmapWeeks.map((w, i) => (
            <RevealOnView key={w.week} delay={i * 0.08} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[41px] sm:-left-[49px] top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-signal bg-void">
                <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
              </span>
              <GlassCard>
                <span className="font-mono text-[11px] uppercase tracking-widest text-cyan">{w.week}</span>
                <h3 className="mt-1 font-display text-lg sm:text-xl font-bold uppercase text-text-primary">
                  {w.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {w.goals.map((g) => (
                    <li key={g} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      {g}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ------------------------------- Mistakes ------------------------------- */}
      <Section eyebrow="Calibration" title="Mistakes worth making — and the one that isn't">
        <div className="grid gap-6 sm:grid-cols-2">
          <RevealOnView>
            <GlassCard className="h-full">
              <h3 className="flex items-center gap-2 font-display text-base font-bold uppercase text-signal">
                <CheckCircle2 className="h-5 w-5" /> Make these
              </h3>
              <ul className="mt-4 space-y-3">
                {mistakesSafe.map((m) => (
                  <li key={m} className="text-sm text-text-secondary leading-relaxed">
                    {m}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </RevealOnView>
          <RevealOnView delay={0.08}>
            <GlassCard className="h-full border-danger/30">
              <h3 className="flex items-center gap-2 font-display text-base font-bold uppercase text-danger">
                <XCircle className="h-5 w-5" /> Never this
              </h3>
              <ul className="mt-4 space-y-3">
                {mistakesFatal.map((m) => (
                  <li key={m} className="text-sm text-text-secondary leading-relaxed">
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-danger/80">
                Permanent platform ban, not a learning moment.
              </p>
            </GlassCard>
          </RevealOnView>
        </div>
      </Section>

      {/* ---------------------------- Report template ---------------------------- */}
      <Section
        eyebrow="Write it so triage is instant"
        title="Report template"
        subtitle="If a triager can't reproduce it in under 5 minutes, the report gets deprioritized. Short sentences, exact steps, clear impact."
      >
        <GlassCard glow="cyan" className="font-mono text-xs sm:text-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-text-dim uppercase tracking-widest text-[10px]">report.md</span>
            <CopyButton text={reportTemplate} />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap text-text-secondary leading-relaxed">
            {reportTemplate}
          </pre>
        </GlassCard>
      </Section>
    </>
  );
}
