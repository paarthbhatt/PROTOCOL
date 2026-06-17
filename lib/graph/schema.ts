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
