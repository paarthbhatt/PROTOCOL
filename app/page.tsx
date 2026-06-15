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
            Field Manual â€” Rev. 1.0
          </p>
          <h1 className="font-display text-4xl font-black uppercase leading-[1.05] text-text-primary sm:text-6xl md:text-7xl">
            Find the crack.
            <br />
            <span className="text-signal text-glow-green">Report it right.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            An interactive, visual guide to the unsolved problems worth building on â€”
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
          "$25B â€” Palo Alto acquires CyberArk",
          "71% of SOC analysts report burnout",
          "$4.1B â€” most-funded security category, 2026",
          "42% of alerts go uninvestigated",
          "10,000:1 business-to-CISO ratio",
        ]}
      />

      {/* ------------------------ Opportunities ------------------------ */}
      <Section
        id="opportunities"
        eyebrow="Ranked by impact Ã— solvability Ã— willingness-to-pay"
        title="Three problems worth solving"
        subtitle="Filtered for a solo technical founder with security-researcher depth â€” not the generic 'biggest threats' list. Each one is acutely painful today, genuinely unsolved, and has budget already allocated."
      >
        <div className="space-y-8">
          {opportunities.map((op, i) => (
            <RevealOnView key={op.id} delay={i * 0.08}>
              <GlassCard glow={i === 0 ? "green" : "none"} className="overflow-hidden">
                <div className="grid gap-8 sm:grid-cols-[auto_1fr]">
                  <div className="flex sm:flex-col items-center sm:items-start gap-3">
                    <span className="font-display text-5xl font-black text-signal/30 sm:text-6xl">
