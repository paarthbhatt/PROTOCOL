"use client";
/* eslint-disable react-hooks/refs --
 * Canvas-based force layout: d3-force mutates node x/y in place every tick
 * (that's how the library works), and the canvas is redrawn imperatively
 * every animation frame outside React's render cycle. Same rationale as
 * NetworkScene.tsx / GraphView3D.tsx. */

import { useEffect, useMemo, useRef } from "react";
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
  type SimulationNodeDatum,
  type SimulationLinkDatum,
} from "d3-force";
import type { KGNode, KGEdge } from "@/lib/graph/schema";
import { categoryMeta } from "@/lib/graph/schema";

interface SimNode extends SimulationNodeDatum {
  id: string;
  node: KGNode;
  degree: number;
}
interface SimLink extends SimulationLinkDatum<SimNode> {
  relation: string;
}

export default function GraphView2D({
  nodes,
  edges,
  onSelect,
  selectedId,
}: {
  nodes: KGNode[];
  edges: KGEdge[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const simNodesRef = useRef<SimNode[]>([]);
  const simLinksRef = useRef<SimLink[]>([]);
  const hoveredRef = useRef<SimNode | null>(null);
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const dprRef = useRef(1);

  const degreeMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of edges) {
      map.set(e.source, (map.get(e.source) ?? 0) + 1);
      map.set(e.target, (map.get(e.target) ?? 0) + 1);
    }
    return map;
  }, [edges]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const canvasEl = canvas;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    canvasEl.width = width * dpr;
    canvasEl.height = height * dpr;
    canvasEl.style.width = `${width}px`;
    canvasEl.style.height = `${height}px`;

    const simNodes: SimNode[] = nodes.map((n) => ({
      id: n.id,
      node: n,
      degree: degreeMap.get(n.id) ?? 0,
    }));
