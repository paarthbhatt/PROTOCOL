"use client";

import { motion, useInView, useReducedMotion as useFramerReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Severity } from "@/lib/content";

/* --------------------------- Section wrapper --------------------------- */

export function Section({
  id,
  className,
  children,
  eyebrow,
  title,
  subtitle,
}: {
  id?: string;
  className?: string;
  children?: ReactNode;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section id={id} className={cn("relative w-full py-20 sm:py-28 px-5 sm:px-8", className)}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title) && (
          <RevealOnView className="mb-12 sm:mb-16">
            {eyebrow && (
              <p className="font-mono text-xs sm:text-sm tracking-[0.35em] text-signal uppercase mb-3">
                {"// "}
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-text-primary text-glow-green leading-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed">
                {subtitle}
              </p>
            )}
          </RevealOnView>
        )}
        {children}
      </div>
    </section>
  );
}

/* --------------------------- Reveal on scroll --------------------------- */

export function RevealOnView({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useFramerReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------- Card --------------------------------- */

export function GlassCard({
  children,
  className,
  glow = "green",
  hoverTilt = false,
}: {
  children: ReactNode;
  className?: string;
  glow?: "green" | "cyan" | "none";
  hoverTilt?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-xl glass-panel p-6 sm:p-7",
        glow === "green" && "box-glow-green",
        glow === "cyan" && "box-glow-cyan",
        hoverTilt && "transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />
      {children}
    </div>
  );
}

/* ------------------------------ Glitch text ------------------------------ */

export function GlitchText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("relative inline-block", className)} data-text={text}>
      {text}
    </span>
  );
}

/* -------------------------------- CTA btn -------------------------------- */

export function CTAButton({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-md px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider transition-all duration-200",
        variant === "solid"
          ? "bg-signal text-void hover:shadow-[0_0_28px_rgba(57,255,138,0.55)]"
          : "border border-border-strong text-signal hover:bg-signal/10",
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/* ------------------------------ Severity chip ----------------------------- */

const severityStyles: Record<Severity, string> = {
  critical: "text-danger border-danger/50 bg-danger/10",
  high: "text-warning border-warning/50 bg-warning/10",
  medium: "text-caution border-caution/50 bg-caution/10",
  low: "text-muted-severity border-muted-severity/50 bg-muted-severity/10",
};

export function SeverityBadge({ level }: { level: Severity }) {
  return (
    <span
      className={cn(
        "inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest",
        severityStyles[level],
      )}
    >
      {level}
    </span>
  );
}

/* -------------------------------- Meter bar ------------------------------- */

export function MeterBar({ label, value, max = 5 }: { label: string; value: number; max?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="flex items-center gap-3">
      <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
        {label}
      </span>
      <div className="flex flex-1 gap-1">
        {Array.from({ length: max }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.15 }}
            animate={inView ? { opacity: i < value ? 1 : 0.15 } : undefined}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className={cn(
              "h-2 flex-1 rounded-sm",
              i < value ? "bg-signal box-glow-green" : "bg-white/10",
            )}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- Count-up stat ---------------------------- */

export function StatCallout({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-2xl sm:text-4xl font-bold text-signal text-glow-green">
        {value}
      </div>
      <div className="mt-1 font-mono text-[11px] sm:text-xs uppercase tracking-wide text-text-secondary">
        {label}
      </div>
    </div>
  );
}

/* ---------------------------------- Ticker -------------------------------- */

export function StatTicker({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-hairline bg-surface/60 py-3">
      <div className="ticker-track flex w-max gap-10 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="font-mono text-xs sm:text-sm text-signal/90 tracking-wide">
            <span className="text-cyan mr-2">▸</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- Copy btn -------------------------------- */

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      aria-label="Copy to clipboard"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        } catch {
          setCopied(false);
        }
      }}
      className="rounded border border-border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-text-secondary transition-colors hover:border-signal hover:text-signal cursor-pointer"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}
