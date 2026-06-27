import type { Metadata } from "next";
import GraphPageClient from "./GraphPageClient";

export const metadata: Metadata = {
  title: "Knowledge Graph // PROTOCOL",
  description:
    "An interactive cybersecurity knowledge graph — 150+ concepts across Web, AI, Mobile, Cloud, Network, and 11 more domains, connected by real relationships.",
};

export default function GraphPage() {
  return <GraphPageClient />;
}
