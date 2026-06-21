"use client";
/* eslint-disable react-hooks/refs --
 * This component wraps the imperative 3d-force-graph library directly
 * against a DOM ref â€” it is not a React Three Fiber scene graph, it's a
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
