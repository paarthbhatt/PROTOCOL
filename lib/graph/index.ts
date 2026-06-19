import type { KGNode, KGEdge, NodeCategory } from "./schema";
import { nodes, edges } from "./dataset";

const nodeMap = new Map<string, KGNode>(nodes.map((n) => [n.id, n]));

export function getNode(id: string): KGNode | undefined {
  return nodeMap.get(id);
}

export function neighborsOf(id: string): { node: KGNode; edge: KGEdge }[] {
  const result: { node: KGNode; edge: KGEdge }[] = [];
  for (const e of edges) {
    if (e.source === id) {
      const n = nodeMap.get(e.target);
      if (n) result.push({ node: n, edge: e });
    } else if (e.target === id) {
      const n = nodeMap.get(e.source);
      if (n) result.push({ node: n, edge: e });
    }
  }
  return result;
}

export function degreeOf(id: string): number {
  let count = 0;
  for (const e of edges) {
    if (e.source === id || e.target === id) count++;
  }
  return count;
}

export function nodesByCategory(category: NodeCategory): KGNode[] {
  return nodes.filter((n) => n.category === category);
}

export function searchNodes(query: string): KGNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return nodes.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

export { nodes, edges };
export * from "./schema";
