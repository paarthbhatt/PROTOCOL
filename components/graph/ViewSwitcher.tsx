"use client";

import { cn } from "@/lib/utils";
import { Boxes, Network, Grid3x3, Table2, History, FileText } from "lucide-react";

export type GraphViewMode = "3d" | "2d" | "matrix" | "table" | "timeline" | "detail";

const VIEWS: { id: GraphViewMode; label: string; icon: typeof Boxes }[] = [
  { id: "3d", label: "3D Graph", icon: Boxes },
  { id: "2d", label: "2D Graph", icon: Network },
  { id: "matrix", label: "Matrix", icon: Grid3x3 },
  { id: "table", label: "Table", icon: Table2 },
  { id: "timeline", label: "Timeline", icon: History },
  { id: "detail", label: "Detail", icon: FileText },
];

export default function ViewSwitcher({
  active,
  onChange,
}: {
  active: GraphViewMode;
  onChange: (v: GraphViewMode) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-hairline bg-surface/60 p-1">
      {VIEWS.map((v) => {
        const Icon = v.icon;
        const isActive = active === v.id;
        return (
          <button
            key={v.id}
            type="button"
            onClick={() => onChange(v.id)}
            aria-pressed={isActive}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors cursor-pointer",
              isActive
                ? "bg-signal/15 text-signal box-glow-green"
                : "text-text-secondary hover:text-signal hover:bg-signal/5",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{v.label}</span>
          </button>
        );
      })}
    </div>
  );
}
