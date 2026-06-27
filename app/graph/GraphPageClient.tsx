"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Boxes, Maximize, Minimize } from "lucide-react";
import { GraphView3D, GraphView2D } from "@/components/graph/GraphViewLoaders";
import MatrixView from "@/components/graph/MatrixView";
import TableView from "@/components/graph/TableView";
import TimelineView from "@/components/graph/TimelineView";
import DetailView from "@/components/graph/DetailView";
import ViewSwitcher, { type GraphViewMode } from "@/components/graph/ViewSwitcher";
import GraphSearch from "@/components/graph/GraphSearch";
import NodeDetailPanel from "@/components/graph/NodeDetailPanel";
import GraphSidebar, { type SidebarSection } from "@/components/graph/GraphSidebar";
import FavoritesPanel from "@/components/graph/FavoritesPanel";
import ComparePanel from "@/components/graph/ComparePanel";
import StatsPanel from "@/components/graph/StatsPanel";
import KnowledgeBasePanel from "@/components/graph/KnowledgeBasePanel";
import SettingsPanel from "@/components/graph/SettingsPanel";
import { RevealOnView } from "@/components/ui/primitives";
import { nodes as allNodes, edges as allEdges } from "@/lib/graph";
import type { NodeCategory } from "@/lib/graph/schema";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { useFavorites } from "@/lib/hooks/useFavorites";
import { useGraphSettings } from "@/lib/hooks/useGraphSettings";
import { cn } from "@/lib/utils";

const SECTION_TITLES: Record<SidebarSection, { title: string; subtitle: string }> = {
  overview: { title: "Overview", subtitle: "Explore the graph across 6 view modes." },
  favorites: { title: "Favorites", subtitle: "Nodes you've bookmarked for quick reference." },
  compare: { title: "Compare", subtitle: "Put two concepts side by side." },
  stats: { title: "Stats", subtitle: "Dataset composition and connectivity." },
  kb: { title: "Knowledge Base", subtitle: "Every real reference link, aggregated." },
  settings: { title: "Settings", subtitle: "Per-browser display preferences." },
};

export default function GraphPageClient() {
  const [section, setSection] = useState<SidebarSection>("overview");
  const [view, setView] = useState<GraphViewMode>("3d");
  const [query, setQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState<Set<NodeCategory>>(new Set());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const tier = useDeviceTier();
  const panelRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { favorites, toggleFavorite, clearFavorites, isFavorite } = useFavorites();
  const { settings, updateSettings } = useGraphSettings();

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(document.fullscreenElement === panelRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      panelRef.current?.requestFullscreen();
    }
  }

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allNodes.filter((n) => {
      if (activeCategories.size > 0 && !activeCategories.has(n.category)) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategories]);

  const filteredNodeIds = useMemo(() => new Set(filteredNodes.map((n) => n.id)), [filteredNodes]);

  const filteredEdges = useMemo(
    () => allEdges.filter((e) => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target)),
    [filteredNodeIds],
  );

  const degreeMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of allEdges) {
      map.set(e.source, (map.get(e.source) ?? 0) + 1);
      map.set(e.target, (map.get(e.target) ?? 0) + 1);
    }
    return map;
  }, []);

  function toggleCategory(c: NodeCategory) {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  }

  function handleSelect(id: string) {
    setSelectedId(id || null);
  }

  function handleOpenDetail(id: string) {
    setSelectedId(id);
    setSection("overview");
    setView("detail");
  }

  const showLite3DNotice = view === "3d" && tier === "lite" && settings.forceFullFx !== true;
  const { title: sectionTitle, subtitle: sectionSubtitle } = SECTION_TITLES[section];

  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative mx-auto max-w-6xl">
          <RevealOnView>
            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.4em] text-cyan text-glow-cyan">
              <Boxes className="h-4 w-4" />
