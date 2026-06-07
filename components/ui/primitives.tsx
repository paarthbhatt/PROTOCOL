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
