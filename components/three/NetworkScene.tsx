"use client";
/* eslint-disable react-hooks/immutability --
 * This file is a real-time WebGL scene: geometry buffers are created once
 * (in an effect) and mutated every frame (in useFrame) by design — that's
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
 * A field of drifting points connected by faint lines when close together —
 * reads as a live network / threat-graph. Density scales down on constrained
 * devices. Entirely decorative background: pointer-events are left untouched
 * by the parent so it never intercepts clicks.
 *
 * Buffers are built and mutated imperatively, entirely through refs, inside
 * an effect (setup) and useFrame (per-tick mutation) — never destructured
 * into component-body locals or threaded through JSX props — so this stays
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
    const lineArr = lineAttr.array as Float32Array;
    let segIndex = 0;
    const threshold = 3.2;
    for (let i = 0; i < count && segIndex < data.maxLinks; i++) {
      for (let j = i + 1; j < count && segIndex < data.maxLinks; j++) {
        const dx = arr[i * 3] - arr[j * 3];
        const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
        const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < threshold * threshold) {
          lineArr[segIndex * 6] = arr[i * 3];
          lineArr[segIndex * 6 + 1] = arr[i * 3 + 1];
          lineArr[segIndex * 6 + 2] = arr[i * 3 + 2];
          lineArr[segIndex * 6 + 3] = arr[j * 3];
          lineArr[segIndex * 6 + 4] = arr[j * 3 + 1];
          lineArr[segIndex * 6 + 5] = arr[j * 3 + 2];
          segIndex++;
        }
      }
    }
    // zero out unused segment slots so stale lines don't linger
    for (let k = segIndex; k < data.maxLinks; k++) {
      lineArr[k * 6] = 0;
      lineArr[k * 6 + 1] = 0;
      lineArr[k * 6 + 2] = 0;
      lineArr[k * 6 + 3] = 0;
      lineArr[k * 6 + 4] = 0;
      lineArr[k * 6 + 5] = 0;
    }
    lineAttr.needsUpdate = true;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry />
        <pointsMaterial color="#39ff8a" size={0.045} sizeAttenuation transparent opacity={0.85} />
      </points>
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#1f8f52" transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

function CameraDrift({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, clock }) => {
    if (reduced) return;
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.05) * 0.6;
    camera.position.y = Math.cos(t * 0.04) * 0.35;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function NetworkScene() {
  // This component is only ever loaded via next/dynamic(..., { ssr: false }),
  // so it never executes on the server — no mount-gate needed here.
  const tier = useDeviceTier();
  const reducedMotion = useReducedMotion();
  const count = tier === "lite" ? 55 : 140;

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        dpr={tier === "lite" ? 1 : [1, 1.6]}
      >
        <color attach="background" args={["#05080a"]} />
        <fog attach="fog" args={["#05080a", 8, 20]} />
        <ambientLight intensity={0.4} />
        <NetworkField key={count} count={count} reduced={reducedMotion} />
        <CameraDrift reduced={reducedMotion} />
        {tier === "full" && (
          <EffectComposer>
            <Bloom intensity={0.85} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
            <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.0006, 0.0006]} />
            <Vignette eskil={false} offset={0.25} darkness={0.9} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
