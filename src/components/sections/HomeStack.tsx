"use client";

import { useRef } from "react";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/layout/GridOverlay";
import { Header } from "@/components/layout/Header";
import { StatusBar } from "@/components/layout/StatusBar";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { About } from "./About";
import { Capabilities } from "./Capabilities";
import { CommunityRail } from "./CommunityRail";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Numbers } from "./Numbers";
import { Process } from "./Process";
import { SelectedWork } from "./SelectedWork";
import { Stack } from "./Stack";
import { WorkedWith } from "./WorkedWith";

/**
 * The home page as two layers (Storyboard A, last frame): the hero
 * sticks once its bottom edge reaches the bottom of the viewport, and
 * the rest of the page slides up over it as one sheet while the hero
 * scales to .94 and dims to 60%. With reduced motion nothing sticks and
 * the page is a plain document.
 */
export function HomeStack() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const layer = root.current?.querySelector<HTMLElement>("[data-hero-layer]");
      const inner = root.current?.querySelector<HTMLElement>("[data-hero-inner]");
      const sheet = root.current?.querySelector<HTMLElement>("[data-sheet]");
      if (!layer || !inner || !sheet) return;

      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const measure = () => {
          const height = layer.offsetHeight;
          const viewport = window.innerHeight;
          layer.style.setProperty("--hero-top", `${Math.min(0, viewport - height)}px`);
          // Scale around the middle of the part of the hero that is on screen.
          const originY = height > viewport ? height - viewport / 2 : height / 2;
          gsap.set(inner, { transformOrigin: `50% ${originY}px` });
        };
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);

        gsap.to(inner, {
          scale: 0.94,
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: sheet,
            start: "top bottom",
            end: "top top",
            scrub: true,
            onLeave: () => gsap.set(layer, { visibility: "hidden" }),
            onEnterBack: () => gsap.set(layer, { visibility: "visible" }),
          },
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", measure);
          layer.style.removeProperty("--hero-top");
          gsap.set(layer, { clearProps: "visibility" });
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div
        data-hero-layer
        className="relative z-0 motion-safe:sticky motion-safe:top-[var(--hero-top,-200vh)]"
      >
        <div data-hero-inner className="relative will-change-transform">
          <GridOverlay />
          <div className="wrap relative">
            <Header />
            <StatusBar />
            <Hero />
          </div>
        </div>
      </div>

      <div
        data-sheet
        className="relative z-10 border-t border-line bg-paper motion-safe:border-ink motion-safe:shadow-[0_-20px_30px_-20px_rgb(11_11_15/0.3)]"
      >
        <GridOverlay />
        <div className="wrap relative">
          <main id="main">
            <WorkedWith />
            <SelectedWork />
            <CommunityRail />
            <Capabilities />
            <Process />
            <Numbers />
            <Stack />
            <About />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
