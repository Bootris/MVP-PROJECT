"use client";

import { useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

/**
 * [05] Process: four steps on a timeline that draws itself as you
 * scroll (left to right on desktop, top to bottom on mobile). Step 02,
 * the MVP, carries the orange dot.
 */
export function Process() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: MQ.motionOk, desktop: "(min-width: 1024px)" },
        (ctx) => {
          if (!ctx.conditions?.motion) return;
          const horizontal = Boolean(ctx.conditions.desktop);
          const line = root.current?.querySelector<HTMLElement>("[data-process-line]");
          const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]", root.current);
          if (!line) return;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: line,
              start: "top 82%",
              end: horizontal ? "top 38%" : "bottom 55%",
              scrub: 0.6,
            },
          });
          tl.fromTo(
            line,
            horizontal ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 },
            { scaleX: 1, scaleY: 1, duration: 1 },
            0,
          );
          steps.forEach((step, i) => {
            const at = i / steps.length;
            tl.fromTo(
              step.querySelector("i"),
              { scale: 0 },
              { scale: 1, duration: 0.12, ease: "back.out(2)" },
              at,
            ).fromTo(
              step.querySelectorAll("[data-process-text]"),
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
              at + 0.02,
            );
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={t.process.label} className="py-16 lg:py-[100px]">
      <p className="mono mb-8 text-muted lg:mb-14">
        [05] <span data-reveal="type">{t.process.label}</span>
      </p>
      <div className="relative">
        <div
          aria-hidden="true"
          data-process-line
          className="absolute top-1.5 bottom-1.5 left-[7px] w-px origin-top-left bg-ink lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
        />
        <ol className="relative flex flex-col gap-7 pl-9 lg:grid lg:grid-cols-4 lg:gap-6 lg:pl-0">
        {t.process.steps.map((step, i) => (
          <li
            key={i}
            data-process-step
            className="relative lg:flex lg:flex-col lg:gap-[18px]"
          >
            <i
              className={`absolute top-1 -left-9 block size-[15px] rounded-full lg:static ${
                i === 1 ? "bg-orange" : "bg-ink"
              }`}
            />
            <span data-process-text className="mono block">
              0{i + 1}
            </span>
            <span
              data-process-text
              className="disp mt-1.5 block text-[22px] tracking-[-0.03em] lg:mt-0 lg:text-[26px]"
            >
              {step}
            </span>
          </li>
        ))}
        </ol>
      </div>
      <p
        className="disp mt-14 max-w-[1000px] text-[30px] lg:mt-24 lg:text-[clamp(36px,4.6vw,68px)]"
        data-reveal="lines"
      >
        <span className="mask">
          <span>{t.process.tagline}</span>
        </span>
      </p>
    </section>
  );
}
