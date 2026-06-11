"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

function OrbitingCore({ reduced }: { reduced: boolean }) {
  const globe = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const outer = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reduced) return;
    if (globe.current) {
      globe.current.rotation.y += delta * 0.35;
      globe.current.rotation.x += delta * 0.12;
    }
    if (ring.current) {
      ring.current.rotation.z += delta * 0.7;
      ring.current.rotation.x += delta * 0.25;
    }
    if (outer.current) {
      outer.current.rotation.y -= delta * 0.18;
    }
  });

  return (
    <>
      <group ref={globe}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshBasicMaterial color="#39ff8a" wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.0, 0]} />
          <meshBasicMaterial color="#1f8f52" wireframe transparent opacity={0.22} />
        </mesh>
      </group>
      <mesh ref={ring}>
        <torusGeometry args={[2.2, 0.012, 8, 128]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.85} />
      </mesh>
      <mesh ref={outer} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.9, 0.006, 6, 96]} />
        <meshBasicMaterial color="#39ff8a" transparent opacity={0.5} />
      </mesh>
    </>
  );
}

function FloatingPoints({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y += delta * 0.05;
  });

  // 60 points distributed on a sphere shell — seeded once via lazy useState
  // initializer (deterministic per mount, not called during render).
  const [positions] = useState(() => {
    const arr = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      const r = 2.6 + Math.random() * 0.4;
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#39ff8a" size={0.04} sizeAttenuation transparent opacity={0.7} />
    </points>
  );
}

export default function BootScene() {
  const tier = useDeviceTier();
  const reducedMotion = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={tier === "lite" ? 1 : [1, 1.4]}
    >
      <ambientLight intensity={0.5} />
      <OrbitingCore reduced={reducedMotion} />
      {tier === "full" && <FloatingPoints reduced={reducedMotion} />}
      {tier === "full" && (
        <EffectComposer>
          <Bloom intensity={0.9} luminanceThreshold={0.1} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
