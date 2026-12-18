"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { stripLocale } from "@/i18n/config";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MQ, motion } from "@/lib/motion";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Lenis inertial scroll driven by the GSAP ticker, so ScrollTrigger and
 * the scroll position never disagree. No scroll-jacking: wheel multiplier
 * 1, touch stays native. With prefers-reduced-motion Lenis is not created
 * at all and the page scrolls natively.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const route = stripLocale(pathname);
  const lastRoute = useRef(route);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motionOk, () => {
      const instance = new Lenis({
        lerp: motion.lenisLerp,
        wheelMultiplier: 1,
        autoRaf: false,
        anchors: true,
      });
      instance.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
      return () => {
        gsap.ticker.remove(raf);
        instance.destroy();
        setLenis(null);
      };
    });

    // Web fonts change line breaks and therefore every trigger position.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  // A new page starts at the top (or at its #hash). Switching language
  // only changes the locale prefix, so the scroll position is kept.
  useEffect(() => {
    if (lastRoute.current === route) return;
    lastRoute.current = route;
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (lenis) lenis.scrollTo(target ?? 0, { immediate: true, force: true });
    else if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [route, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
