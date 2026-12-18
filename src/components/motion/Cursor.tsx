"use client";

import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

/**
 * A small orange dot that trails the pointer and turns into an 84 px
 * "VIEW →" disc over anything marked `data-cursor="view"` (the project
 * devices). The native pointer stays visible. Not rendered for touch or
 * reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motionOk} and ${MQ.finePointer}`, () => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        xTo(e.clientX);
        yTo(e.clientY);
        el.setAttribute("data-visible", "");
        const target = e.target instanceof Element ? e.target : null;
        const marked = target?.closest("[data-cursor]");
        el.dataset.mode =
          marked?.getAttribute("data-cursor") ?? (target?.closest("a, button") ? "link" : "");
      };
      const hide = () => el.removeAttribute("data-visible");

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", hide);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", hide);
        hide();
      };
    });
  });

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cursor-dot" />
      <span className="cursor-disc mono text-[11px]">{t.work.view} →</span>
    </div>
  );
}
