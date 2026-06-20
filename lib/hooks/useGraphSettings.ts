"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "protocol:graph:settings";

export interface GraphSettings {
  /** null = follow device auto-detection (default). true/false = force override. */
  forceFullFx: boolean | null;
  reducedMotionOverride: boolean | null;
}

const DEFAULT_SETTINGS: GraphSettings = {
  forceFullFx: null,
  reducedMotionOverride: null,
};

function readStored(): GraphSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Per-browser graph display preferences (localStorage-backed) — lets a user
 * override the automatic device-tier / reduced-motion heuristics. */
export function useGraphSettings() {
  const [settings, setSettings] = useState<GraphSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount to avoid SSR mismatch
    setSettings(readStored());
  }, []);

  const updateSettings = useCallback((patch: Partial<GraphSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return { settings, updateSettings };
}
