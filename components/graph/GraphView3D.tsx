"use client";
/* eslint-disable react-hooks/refs --
 * This component wraps the imperative 3d-force-graph library directly
 * against a DOM ref — it is not a React Three Fiber scene graph, it's a
 * self-contained WebGL app that owns its own render loop. Effects create
 * the instance once, mutate it via its chainable API on data/prop changes,
 * and tear it down on unmount. See NetworkScene.tsx for the same rationale
 * applied to R3F's useFrame mutation pattern. */

import { useEffect, useMemo, useRef } from "react";
import ForceGraph3D, { type ForceGraph3DInstance } from "3d-force-graph";
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import type { KGNode, KGEdge } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface GraphNode3D extends KGNode {
  x?: number;
  y?: number;
  z?: number;
}

interface GraphLink3D {
  source: string;
  target: string;
  relation: string;
}

const STAR_COUNT = 2400;
const NEBULA_SPOTS: { color: string; x: number; y: number; z: number; size: number }[] = [
  { color: "#7c3aed", x: -260, y: 90, z: -420, size: 520 },
  { color: "#22d3ee", x: 320, y: -140, z: -380, size: 460 },
  { color: "#ff3df0", x: -80, y: -220, z: -520, size: 480 },
];

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function blendColors(a: string, b: string): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const r = Math.round((ar + br) / 2);
  const g = Math.round((ag + bg) / 2);
  const bl = Math.round((ab + bb) / 2);
  return `rgb(${r},${g},${bl})`;
}

function makeNebulaTexture(color: string): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, `${color}55`);
    gradient.addColorStop(0.5, `${color}22`);
    gradient.addColorStop(1, `${color}00`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function buildStarfield(): THREE.Points {
  const positions = new Float32Array(STAR_COUNT * 3);
  const sizes = new Float32Array(STAR_COUNT);
  for (let i = 0; i < STAR_COUNT; i++) {
    const radius = 400 + Math.random() * 900;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    sizes[i] = 0.6 + Math.random() * 1.8;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.PointsMaterial({
    color: "#dfe9ff",
    size: 1.1,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.name = "kg-starfield";
  return points;
}

function buildNebulaGroup(): THREE.Group {
  const group = new THREE.Group();
  group.name = "kg-nebula";
  for (const spot of NEBULA_SPOTS) {
    const texture = makeNebulaTexture(spot.color);
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.set(spot.x, spot.y, spot.z);
    sprite.scale.set(spot.size, spot.size, 1);
    group.add(sprite);
  }
  return group;
}

function buildNodeObject(node: GraphNode3D, degree: number): THREE.Object3D {
  const color = categoryMeta(node.category).color;
  const radius = 2.2 + Math.min(degree, 10) * 0.85;

  const group = new THREE.Group();

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(radius, 2),
    new THREE.MeshBasicMaterial({ color }),
  );
  group.add(core);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 2.1, 16, 16),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    }),
  );
  group.add(glow);

  return group;
}

function endpointColor(endpoint: string | GraphNode3D, fallback: string): string {
  if (endpoint && typeof endpoint === "object" && "category" in endpoint) {
    return categoryMeta(endpoint.category).color;
  }
  return fallback;
}

function linkBlendColor(l: GraphLink3D): string {
  const sc = endpointColor(l.source as unknown as string | GraphNode3D, "#39ff8a");
  const tc = endpointColor(l.target as unknown as string | GraphNode3D, "#22d3ee");
  return blendColors(sc, tc);
}

export default function GraphView3D({
  nodes,
  edges,
  onSelect,
  focusId,
  forceFullFx,
  reducedMotionOverride,
}: {
  nodes: KGNode[];
  edges: KGEdge[];
  onSelect: (id: string) => void;
  focusId?: string | null;
  /** User-settings override for the auto device-tier heuristic: true/false forces full/lite fx, null/undefined follows device detection. */
  forceFullFx?: boolean | null;
  /** User-settings override for prefers-reduced-motion: true/false forces the idle camera drift on/off, null/undefined follows the OS setting. */
  reducedMotionOverride?: boolean | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<ForceGraph3DInstance<GraphNode3D, GraphLink3D> | null>(null);
  const deviceTier = useDeviceTier();
  const osReducedMotion = useReducedMotion();
  const tier = forceFullFx == null ? deviceTier : forceFullFx ? "full" : "lite";
  const reducedMotion = reducedMotionOverride == null ? osReducedMotion : reducedMotionOverride;
  const tierRef = useRef(tier);
  tierRef.current = tier;
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  // Degree (connection count) within the currently-rendered edge set, used
  // to scale node size — recomputed whenever the filtered edge list changes.
  const degreeMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of edges) {
      map.set(e.source, (map.get(e.source) ?? 0) + 1);
      map.set(e.target, (map.get(e.target) ?? 0) + 1);
    }
    return map;
  }, [edges]);
  const degreeMapRef = useRef(degreeMap);
  degreeMapRef.current = degreeMap;

  // Create once
  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const instance = new (ForceGraph3D as unknown as new (
      el: HTMLElement,
    ) => ForceGraph3DInstance<GraphNode3D, GraphLink3D>)(el)
      .backgroundColor("rgba(0,0,0,0)")
      .showNavInfo(false)
      .nodeLabel((n) => `${n.title}`)
      .nodeResolution(12)
      .nodeThreeObject((n) => buildNodeObject(n, degreeMapRef.current.get(n.id) ?? 0))
      .nodeThreeObjectExtend(false)
      .nodeOpacity(0.95)
      .linkColor((l) => linkBlendColor(l))
      .linkOpacity(0.32)
      .linkWidth(0.5)
      .linkCurvature(0.18)
      .linkDirectionalParticles(1)
      .linkDirectionalParticleWidth(1.6)
      .linkDirectionalParticleColor((l) => linkBlendColor(l))
      .linkDirectionalParticleSpeed(0.006)
      .enableNodeDrag(true)
      .onNodeClick((n) => onSelect(n.id))
      .onBackgroundClick(() => onSelect(""));

    // Spacious "galaxy" layout instead of a tight clump.
    instance.d3Force("charge")?.strength(-220);
    instance.d3Force("link")?.distance(70);

    // Space environment: starfield + nebula washes + tinted fog.
    const scene = instance.scene();
    scene.fog = new THREE.FogExp2(0x0a0518, 0.0011);
    const starfield = buildStarfield();
    const nebula = buildNebulaGroup();
    scene.add(starfield);
    scene.add(nebula);

    // Bloom postprocessing — the main lever for a "grandiose" glow. Skipped
    // on constrained devices where the extra composer pass would tank fps.
    if (tierRef.current === "full") {
      const composer = instance.postProcessingComposer();
      const bloom = new UnrealBloomPass(new THREE.Vector2(el.clientWidth, el.clientHeight), 1.4, 0.85, 0.12);
      composer.addPass(bloom);
    }

    // Idle camera drift: slowly orbits the graph, pauses on interaction.
    let idleT = 0;
    let userInteracting = false;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;
    const controls = instance.controls() as {
      addEventListener?: (e: string, cb: () => void) => void;
      removeEventListener?: (e: string, cb: () => void) => void;
    };
    const onInteractionStart = () => {
      userInteracting = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
    const onInteractionEnd = () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        userInteracting = false;
      }, 2200);
    };
    controls.addEventListener?.("start", onInteractionStart);
    controls.addEventListener?.("end", onInteractionEnd);

    instance.onEngineTick(() => {
      starfield.rotation.y += 0.00006;
      starfield.rotation.x += 0.00002;

      if (reducedMotionRef.current || userInteracting) return;
      idleT += 0.0009;
      const camera = instance.camera();
      const radius = Math.hypot(camera.position.x, camera.position.z);
      if (radius > 1) {
        const angle = Math.atan2(camera.position.z, camera.position.x) + idleT * 0.02;
        camera.position.x = Math.cos(angle) * radius;
        camera.position.z = Math.sin(angle) * radius;
        camera.lookAt(0, 0, 0);
      }
    });

    // Resize with container
    const resize = () => {
      instance.width(el.clientWidth).height(el.clientHeight);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    graphRef.current = instance;

    return () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      controls.removeEventListener?.("start", onInteractionStart);
      controls.removeEventListener?.("end", onInteractionEnd);
      ro.disconnect();
      instance._destructor();
      graphRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- instance is created once; data/selection are pushed via separate effects below
  }, []);

  // Push data whenever it changes
  useEffect(() => {
    graphRef.current?.graphData({
      nodes: nodes as GraphNode3D[],
      links: edges.map((e) => ({ source: e.source, target: e.target, relation: e.relation })),
    });
  }, [nodes, edges]);

  // Camera focus when a node is selected externally (e.g. via search)
  useEffect(() => {
    const g = graphRef.current;
    if (!g || !focusId) return;
    const data = g.graphData();
    const target = data.nodes.find((n) => n.id === focusId) as GraphNode3D | undefined;
    if (!target || target.x == null) return;
    const distance = 90;
    const ratio = 1 + distance / Math.hypot(target.x, target.y ?? 0, target.z ?? 0);
    g.cameraPosition(
      { x: (target.x ?? 0) * ratio, y: (target.y ?? 0) * ratio, z: (target.z ?? 0) * ratio },
      { x: target.x ?? 0, y: target.y ?? 0, z: target.z ?? 0 },
      900,
    );
  }, [focusId]);

  return <div ref={containerRef} className="h-full w-full" aria-label="3D knowledge graph" />;
}
