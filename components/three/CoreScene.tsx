"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

function RotatingCore({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const wire = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reduced || !group.current) return;
    group.current.rotation.y += delta * 0.25;
    group.current.rotation.x += delta * 0.08;
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#39ff8a" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[2.05, 0]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

export default function CoreScene() {
  // Only ever loaded via next/dynamic(..., { ssr: false }) — never runs server-side.
  const tier = useDeviceTier();
  const reducedMotion = useReducedMotion();

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ alpha: true }} dpr={tier === "lite" ? 1 : [1, 1.5]}>
        <RotatingCore reduced={reducedMotion} />
        {tier === "full" && (
          <EffectComposer>
            <Bloom intensity={0.7} luminanceThreshold={0.1} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
