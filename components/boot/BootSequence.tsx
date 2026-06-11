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
   * (e.g. "DECRYPTING FIELD MANUALâ€¦" then "DECRYPTING FIELD MANUALâ€¦ OK"). */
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

/** Type-on char speed â€” fast enough to read, slow enough to feel like
 * a real terminal. (ms) */
const CHAR_MS = 18;
/** Pause between lines once they're fully typed. */
const LINE_PAUSE_MS = 220;
/** Pause after the active "decryptingâ€¦" line before its "ok" lands. */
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
