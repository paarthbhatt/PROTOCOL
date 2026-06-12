"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const BootScene = dynamic(() => import("./BootScene"), { ssr: false });

interface BootLine {
  prefix?: string;
  text: string;
  status?: "ok" | "active" | "warn";
  /** When set, the line resolves to this status only after a short pause
   * (e.g. "DECRYPTING FIELD MANUAL…" then "DECRYPTING FIELD MANUAL… OK"). */
  resolveTo?: string;
  /** When set, this line is the trigger to mount the 3D scene. */
  mountScene?: boolean;
}

const SCRIPT: BootLine[] = [
  { prefix: "$", text: "init protocol --field-manual", status: "ok" },
  { prefix: ">", text: "negotiating secure channel (TLS 1.3)", status: "ok" },
  { prefix: ">", text: "verifying researcher identity", status: "ok" },
  { prefix: ">", text: "scanning attack surface: 109 targets", status: "ok" },
  { prefix: ">", text: "loading 3 vulnerability classes", status: "ok" },
  { prefix: ">", text: "loading 30-day operating plan", status: "ok" },
  { prefix: ">", text: "decrypting field manual", resolveTo: "decrypting field manual... ok", status: "active", mountScene: true },
  { prefix: "$", text: "access granted", status: "ok" },
];

/** Type-on char speed — fast enough to read, slow enough to feel like
 * a real terminal. (ms) */
const CHAR_MS = 18;
/** Pause between lines once they're fully typed. */
const LINE_PAUSE_MS = 220;
/** Pause after the active "decrypting…" line before its "ok" lands. */
const RESOLVE_MS = 420;

function delayForChar(i: number, c: string) {
  if (c === " ") return CHAR_MS * 0.6;
  if (/[.,;:]/.test(c)) return CHAR_MS * 1.8;
  // 1-in-18 chars gets a tiny "thinking" pause for verisimilitude
  if (Math.random() < 0.06) return CHAR_MS * 2.2;
  return CHAR_MS * 0.4 + i * 0.01;
}

type Phase = "boot" | "transition" | "done";

/** Full-screen terminal boot sequence. Type-on per character, escalating
 * line count, a Three.js scene that fades in mid-sequence behind the text,
 * and a clip-path "wipe" exit into the site. Skippable any time via click,
 * ESC, or auto-progress when reduced-motion is set. */
export default function BootSequence() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [showResolve, setShowResolve] = useState(false);
  const [phase, setPhase] = useState<Phase>("boot");
  const [showScene, setShowScene] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // Deliberate: sessionStorage is only readable client-side, so this
    // one-time mount check has to live in an effect.
    const seen = sessionStorage.getItem("boot-seen");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen) setVisible(true);
    setChecked(true);
  }, []);

  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }

  function dismiss() {
    if (phase === "done") return;
    clearTimers();
    sessionStorage.setItem("boot-seen", "1");
    setVisible(false);
  }

  // ESC + click to dismiss
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dismiss depends on phase; we just want ESC wired once visible
  }, [visible]);

  // Type-on loop
  useEffect(() => {
    if (!visible || phase !== "boot") return;
    if (lineIndex >= SCRIPT.length) {
      // All lines typed -> transition
      const t = window.setTimeout(() => setPhase("transition"), 320);
      timers.current.push(t);
      return;
    }
    const line = SCRIPT[lineIndex];
    const target = showResolve && line.resolveTo ? line.resolveTo : line.text;
    if (typed.length < target.length) {
      const c = target[typed.length];
      const t = window.setTimeout(() => setTyped(target.slice(0, typed.length + 1)), delayForChar(typed.length, c));
      timers.current.push(t);
    } else {
      // Line fully typed
      // eslint-disable-next-line react-hooks/set-state-in-effect -- scripted effect, must run each tick
      if (line.mountScene) setShowScene(true);
      if (line.resolveTo && !showResolve) {
        const t = window.setTimeout(() => setShowResolve(true), RESOLVE_MS);
        timers.current.push(t);
      } else {
        const t = window.setTimeout(() => {
          setLineIndex((i) => i + 1);
          setTyped("");
          setShowResolve(false);
        }, LINE_PAUSE_MS);
        timers.current.push(t);
      }
    }
    return clearTimers;
  }, [visible, phase, lineIndex, typed, showResolve]);

  // Reduced motion: jump straight to done after first paint
  useEffect(() => {
    if (!reducedMotion || !visible) return;
    if (phase !== "boot") return;
    const t = window.setTimeout(() => setPhase("transition"), 80);
    return () => window.clearTimeout(t);
  }, [reducedMotion, visible, phase]);

  // After transition wipe, fully dismiss
  function onTransitionComplete() {
    setPhase("done");
    dismiss();
  }

  if (!checked || !visible) return null;

  return (
    <AnimatePresence>
      {phase !== "done" ? (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden bg-void"
          onClick={dismiss}
        >
          {/* 3D backdrop, fades in once the "decrypting" line lands */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: showScene ? 1 : 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <BootScene />
          </motion.div>

          {/* scanlines + noise vignette over the whole stage */}
          <div className="absolute inset-0 scanlines pointer-events-none" />
          <div className="absolute inset-0 noise-vignette pointer-events-none" />

          {/* terminal panel */}
          <div className="relative z-10 w-[min(92vw,640px)] rounded-lg border border-hairline bg-void/55 backdrop-blur-sm p-5 sm:p-7 font-mono text-xs sm:text-[13px] shadow-[0_0_60px_rgba(57,255,138,0.08)]">
            <div className="mb-4 flex items-center gap-2 text-signal">
              <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
              <span className="tracking-[0.3em] uppercase text-[10px] sm:text-xs">
                PROTOCOL // System Boot
              </span>
              <span className="ml-auto text-[10px] text-text-dim tracking-widest uppercase">
                {String(Math.min(lineIndex + 1, SCRIPT.length)).padStart(2, "0")}/
                {String(SCRIPT.length).padStart(2, "0")}
              </span>
            </div>

            <div className="space-y-1.5 min-h-[12rem] sm:min-h-[14rem]">
              {SCRIPT.slice(0, lineIndex).map((l, i) => (
                <div key={i} className="flex items-start gap-2 text-text-secondary">
                  <span className="text-cyan shrink-0">{l.prefix ?? "·"}</span>
                  <span className="shrink-0">{l.text}</span>
                  {l.status && <StatusMark status="ok" />}
                </div>
              ))}
              {lineIndex < SCRIPT.length && (
                <div className="flex items-start gap-2 text-text-primary">
                  <span className="text-cyan shrink-0">{SCRIPT[lineIndex].prefix ?? "·"}</span>
                  <span className="shrink-0">
                    {typed}
                    {phase === "boot" && <span className="cursor-blink text-signal">▋</span>}
                  </span>
                  {SCRIPT[lineIndex].status === "ok" && typed.length >= SCRIPT[lineIndex].text.length && (
                    <StatusMark status="ok" />
                  )}
                  {SCRIPT[lineIndex].status === "active" && showResolve && (
                    <StatusMark status="ok" />
                  )}
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3 text-[10px] text-text-dim uppercase tracking-widest">
              <span>{reducedMotion ? "Reduced motion — sequence shortened" : "Press ESC or click to skip"}</span>
              <span className="text-signal">▣ ready</span>
            </div>
          </div>

          {/* clip-path transition into the site */}
          {phase === "transition" && (
            <motion.div
              key="wipe"
              initial={{ clipPath: "inset(0 0 0 0)" }}
              animate={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: reducedMotion ? 0.15 : 0.85, ease: [0.76, 0, 0.24, 1] }}
              onAnimationComplete={onTransitionComplete}
              className="absolute inset-0 z-20 bg-void"
            />
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function StatusMark({ status }: { status: "ok" | "active" | "warn" }) {
  const color =
    status === "ok" ? "text-signal" : status === "warn" ? "text-warning" : "text-cyan";
  return (
    <motion.span
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.18 }}
      className={`font-bold ${color} shrink-0`}
    >
      [OK]
    </motion.span>
  );
}
