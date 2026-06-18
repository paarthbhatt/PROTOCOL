import type { Severity } from "@/lib/content";

export type NodeCategory =
  | "web"
  | "ai"
  | "mobile"
  | "cloud"
  | "network"
  | "malware"
  | "active-directory"
  | "wireless"
  | "iot"
  | "blockchain"
  | "osint"
  | "bug-bounty"
  | "forensics"
  | "red-team"
  | "blue-team"
  | "dark-web";

export type NodeKind = "concept" | "technique" | "tool" | "vulnerability-class" | "framework";

export interface KGRef {
  label: string;
  url: string;
}

export interface KGPayload {
  label: string;
  lang?: string;
  code: string;
}

export interface KGNode {
  id: string;
  title: string;
  category: NodeCategory;
  kind: NodeKind;
  summary: string;
  severity?: Severity;
  tags: string[];
  refs?: KGRef[];
  /** Year the technique/concept became widely known — powers the Timeline view. */
  emerged?: number;
  /** Root causes (only for curated, deeply-enriched nodes). */
  causes?: string[];
  /** Signs of exploitation / detection heuristics. */
  indicators?: string[];
  /** Tools commonly used to find/exploit/detect it (freeform strings). */
  toolsUsed?: string[];
  /** Real example payloads/code, rendered with copy buttons. */
  payloads?: KGPayload[];
  /** Real defensive/mitigation guidance. */
  mitigations?: string[];
  /** Named breaches/CVEs — only high-confidence, well-known ones. */
  realWorldExamples?: string[];
}

export type EdgeRelation =
  | "causes"
  | "mitigated-by"
  | "detected-by"
  | "related-to"
  | "part-of"
  | "requires"
  | "enables"
  | "maps-to";

export interface KGEdge {
  source: string;
  target: string;
  relation: EdgeRelation;
}

export interface CategoryMeta {
  id: NodeCategory;
  label: string;
  color: string;
  glowColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "web", label: "Web Security", color: "#39ff8a", glowColor: "rgba(57,255,138,0.55)" },
  { id: "ai", label: "AI Security", color: "#22d3ee", glowColor: "rgba(34,211,238,0.55)" },
  { id: "mobile", label: "Mobile Security", color: "#a78bfa", glowColor: "rgba(167,139,250,0.55)" },
  { id: "cloud", label: "Cloud Security", color: "#60a5fa", glowColor: "rgba(96,165,250,0.55)" },
  { id: "network", label: "Network Security", color: "#34d399", glowColor: "rgba(52,211,153,0.55)" },
  { id: "malware", label: "Malware", color: "#ff4d4d", glowColor: "rgba(255,77,77,0.55)" },
  { id: "active-directory", label: "Active Directory", color: "#fbbf24", glowColor: "rgba(251,191,36,0.55)" },
  { id: "wireless", label: "Wireless", color: "#2dd4bf", glowColor: "rgba(45,212,191,0.55)" },
  { id: "iot", label: "IoT / OT", color: "#f472b6", glowColor: "rgba(244,114,182,0.55)" },
  { id: "blockchain", label: "Blockchain", color: "#facc15", glowColor: "rgba(250,204,21,0.55)" },
  { id: "osint", label: "OSINT", color: "#38bdf8", glowColor: "rgba(56,189,248,0.55)" },
  { id: "bug-bounty", label: "Bug Bounty", color: "#4ade80", glowColor: "rgba(74,222,128,0.55)" },
  { id: "forensics", label: "Forensics", color: "#c084fc", glowColor: "rgba(192,132,252,0.55)" },
  { id: "red-team", label: "Red Team", color: "#ff3df0", glowColor: "rgba(255,61,240,0.55)" },
  { id: "blue-team", label: "Blue Team", color: "#5eead4", glowColor: "rgba(94,234,212,0.55)" },
  { id: "dark-web", label: "Dark Web", color: "#94a3b8", glowColor: "rgba(148,163,184,0.55)" },
];

export function categoryMeta(id: NodeCategory): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
