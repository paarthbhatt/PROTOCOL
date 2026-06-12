export type Severity = "critical" | "high" | "medium" | "low";

export interface Source {
  label: string;
  url: string;
}

export interface Opportunity {
  rank: number;
  id: string;
  title: string;
  tagline: string;
  stats: { value: string; label: string }[];
  why: string;
  impact: number; // 1-5
  solvability: number; // 1-5
  wtp: number; // 1-5 willingness to pay
  model: string;
  sources: Source[];
}
