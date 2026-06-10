"use client";
/* eslint-disable react-hooks/immutability --
 * This file is a real-time WebGL scene: geometry buffers are created once
 * (in an effect) and mutated every frame (in useFrame) by design â€” that's
 * the standard React Three Fiber pattern, not a bug. useFrame runs outside
 * React's render/commit cycle, so these mutations never touch render
 * output. The React Compiler's static rules can't see that distinction and
 * flag it anyway; this project doesn't build with the compiler plugin, so
 * these are advisory-only here. */

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface FieldData {
  velocities: Float32Array;
  maxLinks: number;
}

/**
 * A field of drifting points connected by faint lines when close together â€”
 * reads as a live network / threat-graph. Density scales down on constrained
 * devices. Entirely decorative background: pointer-events are left untouched
 * by the parent so it never intercepts clicks.
 *
 * Buffers are built and mutated imperatively, entirely through refs, inside
 * an effect (setup) and useFrame (per-tick mutation) â€” never destructured
 * into component-body locals or threaded through JSX props â€” so this stays
 * outside React's render tracking, which is the correct place for a
 * real-time WebGL animation loop to live.
 */
function NetworkField({ count, reduced }: { count: number; reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const dataRef = useRef<FieldData | null>(null);

