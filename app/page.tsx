import { ChevronDown, Quote } from "lucide-react";
import { Section, GlassCard, RevealOnView, CTAButton, MeterBar, StatCallout, StatTicker } from "@/components/ui/primitives";
import { opportunities, honorableMentions } from "@/lib/content";
import { NetworkScene, CoreScene } from "@/components/three/SceneLoaders";

export default function Home() {
  return (
    <>
      {/* ---------------------------- Hero ---------------------------- */}
      <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden">
        <NetworkScene />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
          <p className="mb-5 font-mono text-xs sm:text-sm uppercase tracking-[0.4em] text-cyan text-glow-cyan">
            Field Manual — Rev. 1.0
          </p>
          <h1 className="font-display text-4xl font-black uppercase leading-[1.05] text-text-primary sm:text-6xl md:text-7xl">
            Find the crack.
            <br />
            <span className="text-signal text-glow-green">Report it right.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            An interactive, visual guide to the unsolved problems worth building on —
            and the exact operating plan to start finding real vulnerabilities this week.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <CTAButton href="#opportunities">See the opportunities</CTAButton>
            <CTAButton href="/roadmap" variant="ghost">30-day plan</CTAButton>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-text-dim">
          <ChevronDown className="h-6 w-6" />
        </div>
      </section>

      <StatTicker
        items={[
          "109:1 machine-to-human identity ratio",
          "$25B — Palo Alto acquires CyberArk",
          "71% of SOC analysts report burnout",
          "$4.1B — most-funded security category, 2026",
          "42% of alerts go uninvestigated",
          "10,000:1 business-to-CISO ratio",
        ]}
      />

      {/* ------------------------ Opportunities ------------------------ */}
      <Section
        id="opportunities"
        eyebrow="Ranked by impact × solvability × willingness-to-pay"
        title="Three problems worth solving"
        subtitle="Filtered for a solo technical founder with security-researcher depth — not the generic 'biggest threats' list. Each one is acutely painful today, genuinely unsolved, and has budget already allocated."
      >
        <div className="space-y-8">
          {opportunities.map((op, i) => (
            <RevealOnView key={op.id} delay={i * 0.08}>
              <GlassCard glow={i === 0 ? "green" : "none"} className="overflow-hidden">
                <div className="grid gap-8 sm:grid-cols-[auto_1fr]">
                  <div className="flex sm:flex-col items-center sm:items-start gap-3">
                    <span className="font-display text-5xl font-black text-signal/30 sm:text-6xl">
                      #{op.rank}
                    </span>
                    {op.rank === 1 && (
                      <span className="rounded-full bg-signal/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal">
                        Top Pick
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-text-primary">
                      {op.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-text-secondary leading-relaxed">
                      {op.tagline}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {op.stats.map((s) => (
                        <StatCallout key={s.label} value={s.value} label={s.label} />
                      ))}
                    </div>

                    <div className="mt-6 flex items-start gap-3 rounded-lg border border-hairline bg-void/40 p-4">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                      <p className="text-sm text-text-secondary leading-relaxed">{op.why}</p>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <MeterBar label="Impact" value={op.impact} />
                        <MeterBar label="Solvable" value={op.solvability} />
                        <MeterBar label="Pay" value={op.wtp} />
                      </div>
                      <div className="flex flex-col justify-center gap-2 rounded-lg border border-hairline p-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                          Best-fit model
                        </span>
                        <span className="font-mono text-sm text-cyan">{op.model}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                      {op.sources.map((s) => (
                        <a
                          key={s.url}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-text-dim underline decoration-dotted underline-offset-4 hover:text-signal"
                        >
                          {s.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* --------------------------- Core visual --------------------------- */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <CoreScene />
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <RevealOnView className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan text-glow-cyan mb-3">
              The core thesis
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase text-text-primary max-w-2xl">
              Build the layer that governs what an agent
              <span className="text-signal text-glow-green"> is actually allowed to do</span>
            </h3>
          </RevealOnView>
        </div>
      </section>

      {/* ------------------------- Honorable mentions ------------------------ */}
      <Section
        eyebrow="Considered, not chosen"
        title="Honorable mentions"
        subtitle="Real, well-funded, but the wrong shape for this founder profile."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {honorableMentions.map((m, i) => (
            <RevealOnView key={m.title} delay={i * 0.06}>
              <GlassCard glow="none" hoverTilt className="h-full">
                <h4 className="font-display text-base font-bold uppercase text-text-primary">
                  {m.title}
                </h4>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{m.detail}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-danger">
                  {m.verdict}
                </p>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ------------------------------ CTA out ------------------------------ */}
      <Section className="text-center">
        <RevealOnView>
          <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase text-text-primary">
            Ready to get your <span className="text-signal text-glow-green">hands dirty</span>?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            The fastest way to learn this industry is to start finding real bugs on real
            targets, this week — not another course.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <CTAButton href="/roadmap">Start the 30-day plan</CTAButton>
            <CTAButton href="/arsenal" variant="ghost">Browse the arsenal</CTAButton>
          </div>
        </RevealOnView>
      </Section>
    </>
  );
}
