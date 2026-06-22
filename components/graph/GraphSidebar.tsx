"use client";

import { LayoutGrid, Star, GitCompare, BarChart3, Library, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export type SidebarSection = "overview" | "favorites" | "compare" | "stats" | "kb" | "settings";

const SECTIONS: { id: SidebarSection; label: string; icon: typeof LayoutGrid }[] = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "favorites", label: "Favorites", icon: Star },
  { id: "compare", label: "Compare", icon: GitCompare },
  { id: "stats", label: "Stats", icon: BarChart3 },
  { id: "kb", label: "Knowledge Base", icon: Library },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function GraphSidebar({
  active,
  onChange,
  favoritesCount,
}: {
  active: SidebarSection;
  onChange: (s: SidebarSection) => void;
  favoritesCount: number;
}) {
  return (
    <nav className="glass-panel flex shrink-0 flex-col gap-1 rounded-xl p-2 sm:w-48">
      {SECTIONS.map((s) => {
        const Icon = s.icon;
        const isActive = s.id === active;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            aria-pressed={isActive}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer",
              isActive
                ? "bg-signal/15 text-signal box-glow-green"
                : "text-text-secondary hover:bg-signal/5 hover:text-signal",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{s.label}</span>
            {s.id === "favorites" && favoritesCount > 0 && (
              <span className="ml-auto hidden rounded-full bg-signal/20 px-1.5 py-0.5 text-[10px] text-signal sm:inline">
                {favoritesCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
