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

  useEffect(() => {
    const maxLinks = count * 6;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }
    const linePositions = new Float32Array(maxLinks * 2 * 3);

    pointsRef.current?.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    lineRef.current?.geometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    dataRef.current = { velocities, maxLinks };

    return () => {
      dataRef.current = null;
    };
  }, [count]);

  useFrame(() => {
    const data = dataRef.current;
    if (!data) return;

    const posAttr = pointsRef.current?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;
    if (!posAttr) return;
    const arr = posAttr.array as Float32Array;

    if (!reduced) {
      for (let i = 0; i < count; i++) {
        arr[i * 3] += data.velocities[i * 3];
        arr[i * 3 + 1] += data.velocities[i * 3 + 1];
        arr[i * 3 + 2] += data.velocities[i * 3 + 2];
        if (Math.abs(arr[i * 3]) > 9) data.velocities[i * 3] *= -1;
        if (Math.abs(arr[i * 3 + 1]) > 5) data.velocities[i * 3 + 1] *= -1;
        if (Math.abs(arr[i * 3 + 2]) > 4) data.velocities[i * 3 + 2] *= -1;
      }
      posAttr.needsUpdate = true;
    }

    // Rebuild connective lines between nearby points (throttled by distance^2 threshold)
    const lineAttr = lineRef.current?.geometry.attributes.position as
      | THREE.BufferAttribute
      | undefined;
    if (!lineAttr) return;
