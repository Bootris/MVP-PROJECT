"use client";

import { useLayoutEffect, useState } from "react";

/**
 * True only while the page is on screen. Next.js keeps up to three routes
 * mounted in a hidden React <Activity>, and prerenders the next one there,
 * so the home page in the other language or a case study would otherwise
 * mount a second `device-*` view-transition name. Names must be unique
 * among mounted components.
 *
 * Layout effects do not run in a hidden <Activity>, so a page mounted
 * hidden keeps `false` until it is shown, and gives its name up again
 * when it is hidden.
 */
export function useShown(): boolean {
  const [shown, setShown] = useState(false);
  useLayoutEffect(() => {
    // Syncs with <Activity> visibility, which React exposes only through
    // effects running and cleaning up.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(true);
    return () => setShown(false);
  }, []);
  return shown;
}
