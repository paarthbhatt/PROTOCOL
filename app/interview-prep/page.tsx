import type { Metadata } from "next";
import { ChevronDown, ExternalLink, CheckCircle2, ShieldAlert } from "lucide-react";
import { Section, GlassCard, RevealOnView, CTAButton, StatTicker } from "@/components/ui/primitives";
import { NetworkScene } from "@/components/three/SceneLoaders";
import QuestionBank from "@/components/redteam/QuestionBank";
import { cn } from "@/lib/utils";
import {
  jobTracks,
  certifications,
  certTierLabels,
  recommendedCertPath,
  courseGroups,
  compensationRows,
  compMarketNote,
  compSources,
  remoteNotes,
  fresherTips,
  prepPlan,
  type CertTier,
} from "@/lib/redteam";

export const metadata: Metadata = {
  title: "Red Team Interview Prep // PROTOCOL",
  description:
    "A complete 2026 red team / offensive security interview prep guide — job tracks, certifications, an interview question bank, compensation data, and a 90-day plan.",
};

const tierColor: Record<CertTier, string> = {
  tier1: "text-signal border-signal/40 bg-signal/10",
  tier2: "text-cyan border-cyan/40 bg-cyan/10",
  tier3: "text-caution border-caution/40 bg-caution/10",
  baseline: "text-text-secondary border-hairline bg-surface/60",
  ai: "text-danger border-danger/40 bg-danger/10",
};

const CERT_TIER_ORDER: CertTier[] = ["tier1", "tier2", "tier3", "baseline", "ai"];

export default function InterviewPrepPage() {
  return (
    <>
      {/* ---------------------------- Hero ---------------------------- */}
      <section className="relative flex min-h-[85dvh] w-full items-center justify-center overflow-hidden border-b border-hairline">
        <NetworkScene />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
          <p className="mb-5 font-mono text-xs sm:text-sm uppercase tracking-[0.4em] text-cyan text-glow-cyan">
            Red Team / Offensive Security — 2026
          </p>
          <h1 className="font-display text-4xl font-black uppercase leading-[1.05] text-text-primary sm:text-6xl">
            Interview Prep
            <br />
            <span className="text-signal text-glow-green">Field Manual</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Web App RT · AI Red Teaming · Dark Web / OSINT · Private + Government + Remote.
            Job tracks, ranked certifications, a full interview question bank, real compensation
            data, and a 90-day plan to get there.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-warning/30 bg-warning/5 px-4 py-2.5 font-mono text-xs text-warning">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            Ethical, authorized-testing scope only — pentest engagements, bug bounty, CTF, AI safety red teaming, cleared govt work.
          </div>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <CTAButton href="#tracks">See job tracks</CTAButton>
            <CTAButton href="#questions" variant="ghost">Question bank</CTAButton>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-text-dim">
          <ChevronDown className="h-6 w-6" />
        </div>
      </section>

      <StatTicker
        items={[
          "$280K+ ceiling — AI Red Team Researcher",
          "OSCP — industry baseline cert, no expiry",
          "Aug 2, 2026 — EU AI Act full enforcement",
          "~14% of orgs have adequate AI security talent",
          "7 interview tracks, ~70 questions",
          "6 distinct red team career paths",
        ]}
      />

      {/* ------------------------------ Job tracks ------------------------------ */}
      <Section
        id="tracks"
        eyebrow="1. Job requirements by track"
        title="Six red team career paths"
        subtitle="Same offensive-security foundation, different specializations — pick the track that matches where you want to be in 3 years, not just what's hiring this month."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {jobTracks.map((t, i) => (
            <RevealOnView key={t.id} delay={i * 0.05}>
              <GlassCard hoverTilt className="h-full">
                <h3 className="font-display text-lg font-bold uppercase text-text-primary">{t.title}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-cyan">{t.summary}</p>
                <ul className="mt-4 space-y-2.5">
                  {t.bullets.map((b) => (
                    <li key={b} className="text-sm text-text-secondary leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-md border border-hairline bg-void/40 px-3 py-2 font-mono text-xs text-signal/90">
                  {t.requirements}
                </p>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ---------------------------- Certifications ---------------------------- */}
      <Section
        eyebrow="2. Certifications — ranked"
        title="What to actually go get"
        subtitle="Ordered by how often hiring managers ask for it, not by exam difficulty."
      >
        <div className="space-y-8">
          {CERT_TIER_ORDER.map((tier) => {
            const certs = certifications.filter((c) => c.tier === tier);
            if (certs.length === 0) return null;
            return (
              <div key={tier}>
                <span
                  className={cn(
                    "inline-block rounded border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest",
                    tierColor[tier],
                  )}
                >
                  {certTierLabels[tier]}
                </span>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {certs.map((c, i) => (
                    <RevealOnView key={c.name} delay={i * 0.03}>
                      <GlassCard className="h-full py-4">
                        <h4 className="font-display text-sm font-bold uppercase text-text-primary">{c.name}</h4>
                        <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">{c.focus}</p>
                        <p className="mt-2 font-mono text-[11px] text-cyan/90 leading-relaxed">{c.notes}</p>
                      </GlassCard>
                    </RevealOnView>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <RevealOnView className="mt-8">
          <GlassCard glow="green">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">Recommended path</h3>
            <p className="mt-2 text-sm sm:text-base text-text-secondary leading-relaxed">{recommendedCertPath}</p>
          </GlassCard>
        </RevealOnView>
      </Section>

      {/* ------------------------------ Courses ------------------------------ */}
      <Section
        eyebrow="3. Training resources"
        title="Where to actually learn this"
        subtitle="Grouped by track — start with the free ones, invest in OffSec/SANS once you know which direction you're headed."
      >
        <div className="space-y-8">
          {courseGroups.map((group, gi) => (
            <div key={group.category}>
              <h3 className="mb-3 font-display text-base font-bold uppercase text-text-primary">{group.category}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, i) => (
                  <RevealOnView key={item.name} delay={(gi * 0.02 + i * 0.03) % 0.4}>
                    <GlassCard hoverTilt className="h-full py-4">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-sm font-bold text-signal hover:text-glow-green"
                        >
                          {item.name}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        <span className="font-mono text-sm font-bold text-text-primary">{item.name}</span>
                      )}
                      <p className="mt-2 text-xs text-text-secondary leading-relaxed">{item.note}</p>
                    </GlassCard>
                  </RevealOnView>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* --------------------------- Question bank --------------------------- */}
      <Section
        id="questions"
        eyebrow="4. Interview question bank"
        title="Every question, by track"
        subtitle="Tracks with worked answers show the reasoning — the rest are practice prompts, drill them out loud before the real thing."
      >
        <QuestionBank />
      </Section>

      {/* ------------------------------ Compensation ------------------------------ */}
      <Section
        eyebrow="5. Compensation"
        title="Role → pay mapping"
        subtitle="US remote, India base, and remote-from-India-for-US/EU figures, 2026 estimates. Adjust for local market and cost of living."
      >
        <div className="glass-panel overflow-x-auto rounded-xl">
          <table className="w-full min-w-[720px] border-collapse font-mono text-xs">
            <thead className="sticky top-0 bg-void/95 backdrop-blur">
              <tr className="border-b border-hairline">
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">Role</th>
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">Sector</th>
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">Remote US</th>
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">India Base</th>
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">India for US/EU</th>
                <th className="p-3 text-left uppercase tracking-widest text-text-secondary">Notes</th>
              </tr>
            </thead>
            <tbody>
              {compensationRows.map((r) => (
                <tr key={r.role} className="border-b border-hairline/60 transition-colors hover:bg-surface/60">
                  <td className="p-3 text-text-primary">{r.role}</td>
                  <td className="p-3 text-text-secondary">{r.sector}</td>
                  <td className="p-3 text-signal">{r.usRemote}</td>
                  <td className="p-3 text-cyan">{r.indiaBase}</td>
                  <td className="p-3 text-cyan/80">{r.indiaForUsEu}</td>
                  <td className="p-3 text-text-dim">{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <RevealOnView className="mt-6">
          <GlassCard glow="cyan">
            <p className="text-sm text-text-secondary leading-relaxed">{compMarketNote}</p>
          </GlassCard>
        </RevealOnView>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5">
          {compSources.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] text-text-dim hover:text-signal"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Section>

      {/* ---------------------------- Remote notes ---------------------------- */}
      <Section eyebrow="6. Remote-specific notes" title="What remote hiring actually looks like">
        <GlassCard glow="green">
          <ul className="space-y-4">
            {remoteNotes.map((n, i) => (
              <RevealOnView key={n} delay={i * 0.05}>
                <li className="flex items-start gap-3 text-sm sm:text-base text-text-secondary leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  {n}
                </li>
              </RevealOnView>
            ))}
          </ul>
        </GlassCard>
      </Section>

      {/* ----------------------------- Fresher tips ----------------------------- */}
      <Section
        eyebrow="7. Indian freshers targeting global remote roles"
        title="Bypass HR, build proof of work"
        subtitle="A high-paying US/EU remote job directly from India as a fresher is hard because of HR filters and timezone barriers — but achievable with the right strategy."
      >
        <div className="space-y-4">
          {fresherTips.map((t, i) => (
            <RevealOnView key={t.title} delay={i * 0.05}>
              <GlassCard className="flex items-start gap-4">
                <span className="font-display text-2xl font-black text-signal/40 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase text-text-primary">{t.title}</h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{t.detail}</p>
                </div>
              </GlassCard>
            </RevealOnView>
          ))}
        </div>
      </Section>

      {/* ----------------------------- 90-day plan ----------------------------- */}
      <Section eyebrow="8. Suggested prep plan" title="90 days, phase by phase">
        <div className="relative border-l-2 border-signal-dim/40 pl-8 sm:pl-10">
          {prepPlan.map((w, i) => (
            <RevealOnView key={w.period} delay={i * 0.08} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[41px] sm:-left-[49px] top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-signal bg-void">
                <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
              </span>
              <GlassCard>
                <span className="font-mono text-[11px] uppercase tracking-widest text-cyan">{w.period}</span>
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
    </>
  );
}
