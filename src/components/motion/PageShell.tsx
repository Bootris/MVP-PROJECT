"use client";

import { ViewTransition, useRef } from "react";
import { useReveals } from "./Reveals";

/**
 * Wraps one page. Runs the scroll reveals for everything inside it and
 * gives the page its view-transition roles: a fade when leaving or
 * entering a route, a 200 ms cross-fade when the language is switched.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveals(ref);

  return (
    <ViewTransition
      enter="page-enter"
      exit="page-exit"
      update={{ lang: "lang-swap", default: "none" }}
      default="none"
    >
      <div ref={ref} id="content" className="relative overflow-x-clip">
        {children}
      </div>
    </ViewTransition>
  );
}
