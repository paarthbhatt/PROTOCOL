"use client";

import { Settings, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/primitives";
import type { GraphSettings } from "@/lib/hooks/useGraphSettings";

function ToggleRow({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: boolean | null;
  onChange: (v: boolean | null) => void;
}) {
  const options: { id: boolean | null; label: string }[] = [
    { id: null, label: "Auto" },
    { id: true, label: "Force on" },
    { id: false, label: "Force off" },
  ];

  return (
    <div className="flex flex-col gap-2 border-b border-hairline py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-mono text-sm text-text-primary">{label}</p>
        <p className="mt-0.5 text-xs text-text-secondary">{description}</p>
      </div>
      <div className="flex gap-1 rounded-lg border border-hairline bg-surface/60 p-1">
        {options.map((o) => (
          <button
            key={String(o.id)}
            type="button"
            onClick={() => onChange(o.id)}
            className={cn(
              "rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer",
              value === o.id ? "bg-signal/15 text-signal" : "text-text-secondary hover:text-signal",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPanel({
  settings,
  onUpdate,
  onClearFavorites,
  favoritesCount,
}: {
  settings: GraphSettings;
  onUpdate: (patch: Partial<GraphSettings>) => void;
  onClearFavorites: () => void;
  favoritesCount: number;
}) {
  return (
    <div className="max-w-2xl space-y-6">
      <GlassCard>
        <h3 className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
          <Settings className="h-3.5 w-3.5" />
          Display
        </h3>
        <ToggleRow
          label="3D effects intensity"
          description="Override the automatic device-tier detection for the 3D view (bloom, starfield, particle density)."
          value={settings.forceFullFx}
          onChange={(v) => onUpdate({ forceFullFx: v })}
        />
        <ToggleRow
          label="Reduced motion"
          description="Override your OS prefers-reduced-motion setting for graph animations."
          value={settings.reducedMotionOverride}
          onChange={(v) => onUpdate({ reducedMotionOverride: v })}
        />
      </GlassCard>

      <GlassCard>
        <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-danger">Data</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-sm text-text-primary">Clear favorites</p>
            <p className="mt-0.5 text-xs text-text-secondary">
              Removes all {favoritesCount} bookmarked node{favoritesCount === 1 ? "" : "s"} from this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClearFavorites}
            disabled={favoritesCount === 0}
            className="flex items-center gap-1.5 rounded-md border border-danger/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-danger transition-colors hover:bg-danger/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </GlassCard>

      <p className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
        All settings and favorites are stored locally in this browser only — no account, no server.
      </p>
    </div>
  );
}
