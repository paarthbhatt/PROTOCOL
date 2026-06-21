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
    const nodeById = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks: SimLink[] = edges
      .filter((e) => nodeById.has(e.source) && nodeById.has(e.target))
      .map((e) => ({ source: e.source, target: e.target, relation: e.relation }));

    simNodesRef.current = simNodes;
    simLinksRef.current = simLinks;

    const simulation = forceSimulation(simNodes)
      .force(
        "link",
        forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance(46)
          .strength(0.35),
      )
      .force("charge", forceManyBody().strength(-90))
      .force("center", forceCenter(width / 2, height / 2))
      .force(
        "collide",
        forceCollide<SimNode>().radius((d) => 6 + Math.min(d.degree, 10) * 1.4),
      )
      .alphaDecay(0.02);

    function draw() {
      if (!ctx) return;
      ctx.save();
      ctx.scale(dprRef.current, dprRef.current);
      ctx.clearRect(0, 0, width, height);

      // Links
      ctx.lineWidth = 0.7;
      for (const l of simLinksRef.current) {
        const s = l.source as SimNode;
        const t = l.target as SimNode;
        if (s.x == null || t.x == null) continue;
        ctx.strokeStyle = "rgba(57,255,138,0.18)";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y ?? 0);
        ctx.lineTo(t.x, t.y ?? 0);
        ctx.stroke();
      }

      // Nodes
      for (const n of simNodesRef.current) {
        if (n.x == null || n.y == null) continue;
        const r = 3 + Math.min(n.degree, 10) * 0.9;
        const color = categoryMeta(n.node.category).color;
        const isSelected = n.id === selectedIdRef.current;
        const isHovered = hoveredRef.current?.id === n.id;

        if (isSelected || isHovered) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 5, 0, Math.PI * 2);
          ctx.fillStyle = `${color}33`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (isSelected || isHovered || n.degree >= 8) {
          ctx.font = "10px var(--font-jbmono), monospace";
          ctx.fillStyle = "#eaf6f0";
          ctx.fillText(n.node.title, n.x + r + 4, n.y + 3);
        }
      }
      ctx.restore();
    }

    simulation.on("tick", draw);

    function toGraphCoords(clientX: number, clientY: number) {
      const rect = canvasEl.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function nodeAt(x: number, y: number): SimNode | null {
      for (let i = simNodesRef.current.length - 1; i >= 0; i--) {
        const n = simNodesRef.current[i];
        if (n.x == null || n.y == null) continue;
        const r = 3 + Math.min(n.degree, 10) * 0.9 + 3;
        if ((n.x - x) ** 2 + (n.y - y) ** 2 <= r * r) return n;
      }
      return null;
    }

    function onMove(e: MouseEvent) {
      const { x, y } = toGraphCoords(e.clientX, e.clientY);
      const hit = nodeAt(x, y);
      hoveredRef.current = hit;
      canvasEl.style.cursor = hit ? "pointer" : "default";
      draw();
    }

    function onClick(e: MouseEvent) {
      const { x, y } = toGraphCoords(e.clientX, e.clientY);
      const hit = nodeAt(x, y);
      onSelect(hit ? hit.id : "");
    }

    canvasEl.addEventListener("mousemove", onMove);
    canvasEl.addEventListener("click", onClick);

    const ro = new ResizeObserver(() => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvasEl.width = width * dprRef.current;
      canvasEl.height = height * dprRef.current;
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      simulation.force("center", forceCenter(width / 2, height / 2));
      simulation.alpha(0.3).restart();
    });
    ro.observe(container);

    return () => {
      simulation.stop();
      canvasEl.removeEventListener("mousemove", onMove);
      canvasEl.removeEventListener("click", onClick);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onSelect is stable from parent via useCallback-equivalent usage; re-running per-render would restart the simulation
  }, [nodes, edges, degreeMap]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <canvas ref={canvasRef} className="h-full w-full" aria-label="2D knowledge graph" />
    </div>
  );
}
