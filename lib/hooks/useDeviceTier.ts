"use client";

import { useEffect, useState } from "react";

function computeTier(): "full" | "lite" {
  const cores =
    typeof navigator !== "undefined" && "hardwareConcurrency" in navigator
      ? navigator.hardwareConcurrency
      : 8;
  const narrow = window.matchMedia("(max-width: 767px)").matches;
  return narrow || cores <= 4 ? "lite" : "full";
}

/** Rough heuristic for whether we're on a constrained device (small
 * viewport or low core count). Used to scale back particle counts /
 * postprocessing rather than fully disabling 3D on mobile. */
export function useDeviceTier(): "full" | "lite" {
  const [tier, setTier] = useState<"full" | "lite">("full");

  useEffect(() => {
    // Deliberate: render the "full" default first (matches SSR), then
    // correct once the real viewport/hardware is known, to avoid a
    // hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTier(computeTier());

    const mql = window.matchMedia("(max-width: 767px)");
    const listener = () => setTier(computeTier());
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  return tier;
}
