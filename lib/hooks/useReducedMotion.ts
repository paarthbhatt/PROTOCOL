"use client";

import { useEffect, useState } from "react";

/** Tracks the user's `prefers-reduced-motion` OS preference. Defaults to
 * `false` on the server / before hydration so SSR output matches a
 * motion-enabled first paint, then corrects immediately on mount. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Deliberate: render matches SSR (false) first, then correct once the
    // real browser preference is known, to avoid a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mql.matches);
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }, []);

  return reduced;
}
