import type { Metadata } from "next";
import { Terminal, Wrench } from "lucide-react";
import { Section, GlassCard, RevealOnView, SeverityBadge, CopyButton } from "@/components/ui/primitives";
import { toolStack, bugClasses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Arsenal // PROTOCOL",
  description: "The fastest-yielding vulnerability classes and the tool stack to find them.",
};

export default function ArsenalPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <div className="absolute inset-0 grid-bg opacity-25" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan text-glow-cyan mb-4">
            The Arsenal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-text-primary text-glow-green">
            Highest ROI Per Hour
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-text-secondary leading-relaxed">
            Skip hunting for a novel SQLi on day one. These bug classes are mechanical,
            fast to check at scale, and still routinely valid.
          </p>
        </div>
      </section>

      {/* ------------------------------ Tool stack ------------------------------ */}
      <Section eyebrow="Install today" title="Core tool stack">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolStack.map((t, i) => (
            <RevealOnView key={t.name} delay={i * 0.04}>
              <GlassCard hoverTilt className="h-full">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-signal" />
                  <span className="font-mono text-sm font-bold text-text-primary">{t.name}</span>
                </div>
                <p className="mt-2 text-xs text-text-secondary leading-relaxed">{t.use}</p>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Bug classes ------------------------------ */}
      <Section
        eyebrow="Hunt these first"
        title="Fast-yield vulnerability classes"
        subtitle="Highest ROI per hour spent — this is what actually pays your first bounties while you build toward harder chained exploits."
      >
        <div className="space-y-5">
          {bugClasses.map((b, i) => (
            <RevealOnView key={b.name} delay={i * 0.06}>
              <GlassCard className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-bold uppercase text-text-primary">
                      {b.name}
                    </h3>
                    <SeverityBadge level={b.severity} />
                  </div>
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">{b.detail}</p>
                </div>
                <div className="rounded-lg border border-hairline bg-void/50 p-4 font-mono text-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-text-dim uppercase tracking-widest text-[10px]">
                      <Terminal className="h-3 w-3" /> command
                    </span>
                    <CopyButton text={b.command} />
                  </div>
                  <code className="block overflow-x-auto text-signal/90">{b.command}</code>
                </div>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>
    </>
  );
}
