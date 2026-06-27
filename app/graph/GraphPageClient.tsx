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
              Knowledge Universe
            </p>
            <h1 className="font-display text-3xl font-black uppercase text-text-primary text-glow-green sm:text-5xl">
              Cybersecurity Knowledge Graph
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-text-secondary leading-relaxed">
              {allNodes.length} concepts across 16 domains, {allEdges.length}+ real relationships.
              Web, AI, Mobile, Cloud, Network, Malware, Active Directory, Wireless, IoT, Blockchain,
              OSINT, Bug Bounty, Forensics, Red Team, Blue Team, and Dark Web — all connected.
            </p>
          </RevealOnView>
        </div>
      </section>

      <div className="sticky top-[64px] z-30 border-b border-hairline bg-void/90 px-5 py-4 backdrop-blur-md sm:px-8">
        <div className="mx-auto max-w-6xl">
          <GraphSearch
            query={query}
            onQueryChange={setQuery}
            activeCategories={activeCategories}
            onToggleCategory={toggleCategory}
            onClearCategories={() => setActiveCategories(new Set())}
            resultCount={filteredNodes.length}
          />
        </div>
      </div>

      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row">
          <GraphSidebar active={section} onChange={setSection} favoritesCount={favorites.length} />

          <div className="min-w-0 flex-1">
            <div className="mb-4">
              <h2 className="font-display text-lg font-bold uppercase text-text-primary">{sectionTitle}</h2>
              <p className="text-sm text-text-secondary">{sectionSubtitle}</p>
            </div>

            {section === "overview" && (
              <>
                <div className="mb-4 flex justify-end">
                  <ViewSwitcher active={view} onChange={setView} />
                </div>

                {showLite3DNotice && (
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-warning">
                    Reduced complexity active on this device — try the 2D view, or force full effects in Settings.
                  </p>
                )}

                <div className="relative grid gap-4 lg:grid-cols-[1fr_360px]">
                  <div
                    className="pointer-events-none absolute -inset-16 -z-10 opacity-70 blur-3xl"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(124,58,237,0.22), transparent 70%), radial-gradient(closest-side at 80% 20%, rgba(34,211,238,0.18), transparent 65%), radial-gradient(closest-side at 20% 80%, rgba(255,61,240,0.16), transparent 65%)",
                    }}
                  />
                  <div
                    ref={panelRef}
                    className={cn(
                      "glass-panel relative h-[70vh] min-h-[480px] overflow-hidden rounded-xl",
                      isFullscreen && "!h-screen !rounded-none",
                    )}
                  >
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                      className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-surface/70 text-text-secondary transition-colors hover:text-signal hover:bg-signal/10 cursor-pointer"
                    >
                      {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                    </button>
                    {view === "3d" && (
                      <GraphView3D
                        nodes={filteredNodes}
                        edges={filteredEdges}
                        onSelect={handleSelect}
                        focusId={selectedId}
                        forceFullFx={settings.forceFullFx}
                        reducedMotionOverride={settings.reducedMotionOverride}
                      />
                    )}
                    {view === "2d" && (
                      <GraphView2D
                        nodes={filteredNodes}
                        edges={filteredEdges}
                        onSelect={handleSelect}
                        selectedId={selectedId}
                      />
                    )}
                    {view === "matrix" && (
                      <div className="h-full w-full p-4">
                        <MatrixView nodes={filteredNodes} onSelect={handleSelect} selectedId={selectedId} />
                      </div>
                    )}
                    {view === "table" && (
                      <TableView
                        nodes={filteredNodes}
                        degreeMap={degreeMap}
                        onSelect={handleSelect}
                        selectedId={selectedId}
                      />
                    )}
                    {view === "timeline" && (
                      <TimelineView nodes={filteredNodes} onSelect={handleSelect} selectedId={selectedId} />
                    )}
                    {view === "detail" && <DetailView nodeId={selectedId} onSelect={handleSelect} />}
                  </div>

                  <div className="h-[70vh] min-h-[480px]">
                    {selectedId ? (
                      <NodeDetailPanel
                        nodeId={selectedId}
                        onClose={() => setSelectedId(null)}
                        onNavigate={handleSelect}
                        onOpenDetail={handleOpenDetail}
                        isFavorite={isFavorite}
                        onToggleFavorite={toggleFavorite}
                      />
                    ) : (
                      <div className="glass-panel flex h-full flex-col items-center justify-center rounded-xl p-6 text-center">
                        <Boxes className="h-8 w-8 text-text-dim" />
                        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-dim">
                          Select a node to inspect it
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {section === "favorites" && (
              <FavoritesPanel favoriteIds={favorites} onSelect={handleOpenDetail} onToggleFavorite={toggleFavorite} />
            )}

            {section === "compare" && <ComparePanel />}

            {section === "stats" && <StatsPanel onSelect={handleOpenDetail} />}

            {section === "kb" && <KnowledgeBasePanel />}

            {section === "settings" && (
              <SettingsPanel
                settings={settings}
                onUpdate={updateSettings}
                onClearFavorites={clearFavorites}
                favoritesCount={favorites.length}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
