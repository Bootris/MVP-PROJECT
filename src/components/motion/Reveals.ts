"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ, motion } from "@/lib/motion";

/**
 * Declarative scroll reveals. Mark an element and it animates once when
 * it enters the viewport:
 *
 *   data-reveal="up"     fade + 24 px rise
 *   data-reveal="lines"  every `.mask > span` inside rises through its mask
 *   data-reveal="draw"   hairline draws left to right
 *   data-reveal="type"   mono label types in, 18 ms per character
 *   data-count="1234"    number counts up over 1400 ms
 *
 * `data-reveal-delay="0.3"` adds a delay in seconds.
 * With prefers-reduced-motion every one of them is a 200 ms opacity fade
 * and numbers show their final value. Initial hidden states live in
 * globals.css and only apply until `data-revealed` is set, so text that
 * re-renders later (language switch) never gets hidden again.
 */
function play(el: HTMLElement, order: number, reduced: boolean) {
  const delay = Number(el.dataset.revealDelay ?? 0) + order * motion.stagger;
  el.setAttribute("data-revealed", "");

  if (reduced) {
    gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: motion.durFade, ease: "none", clearProps: "opacity" },
    );
    return;
  }

  switch (el.dataset.reveal) {
    case "lines":
      gsap.fromTo(
        el.querySelectorAll(".mask > span"),
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: motion.durReveal,
          ease: motion.easeOut,
          stagger: motion.stagger,
          delay,
          clearProps: "transform",
        },
      );
      break;
    case "draw":
      gsap.fromTo(
        el,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: motion.easeOut, delay, clearProps: "transform" },
      );
      break;
    case "type": {
      const chars = Math.max(1, (el.textContent ?? "").length);
      gsap.fromTo(
        el,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: chars * motion.typeChar,
          ease: `steps(${chars})`,
          delay,
          clearProps: "clipPath",
        },
      );
      break;
    }
    default:
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: motion.easeOut,
          delay,
          clearProps: "opacity,transform",
        },
      );
  }
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const node = el.firstChild;
  if (!Number.isFinite(target) || !node) return;
  const state = { value: 0 };
  gsap.to(state, {
    value: target,
    duration: motion.countUp,
    ease: "power3.out",
    onUpdate: () => {
      node.nodeValue = Math.round(state.value).toLocaleString("en-US");
    },
  });
}

export function useReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: MQ.motionOk, reduced: MQ.reduced }, (ctx) => {
        const reduced = Boolean(ctx.conditions?.reduced);
        const pending = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", scope.current)
          .filter((el) => !el.hasAttribute("data-revealed"));

        ScrollTrigger.batch(pending, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => batch.forEach((el, i) => play(el as HTMLElement, i, reduced)),
        });

        if (!reduced) {
          gsap.utils.toArray<HTMLElement>("[data-count]", scope.current).forEach((el) => {
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              once: true,
              onEnter: () => countUp(el),
            });
          });
        }
      });

      // Pinned sections above were created first (child effects run before
      // this one); put every trigger in page order and measure again.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope },
  );
}
