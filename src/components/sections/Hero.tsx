"use client";

import { useRef, type CSSProperties } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Laptop, Phone, Screen } from "@/components/ui/Device";
import { LiveDot } from "@/components/ui/LiveDot";
import { projects } from "@/content/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ, motion } from "@/lib/motion";

/**
 * Storyboard A. The load sequence is CSS (globals.css, "Hero"), so it
 * starts with the first paint. JS only adds the cursor follow: the
 * device turns up to ±8° toward the pointer.
 */
export function Hero() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);
  const featured = projects[0];

  useGSAP(
    () => {
      const tilt = root.current?.querySelector<HTMLElement>("[data-tilt]");
      if (!tilt) return;
      const mm = gsap.matchMedia();
      mm.add(`${MQ.motionOk} and ${MQ.finePointer}`, () => {
        gsap.set(tilt, { transformPerspective: 1600 });
        const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3" });
        const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 2 * motion.tiltCursor);
          rx((0.5 - e.clientY / window.innerHeight) * 2 * motion.tiltCursor);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  const kicker = `[00]\u00a0\u00a0${t.hero.kicker}`;

  return (
    <section ref={root} id="top" className="pt-10 pb-16 lg:pt-[72px] lg:pb-[120px]">
      <p className="mono mb-7 text-muted lg:mb-10">
        <span
          className="hero-type inline-block"
          style={{ "--chars": kicker.length } as CSSProperties}
        >
          {kicker}
        </span>
      </p>

      <h1 className="disp max-w-[1240px] text-[clamp(40px,7.2vw,112px)]">
        {t.hero.lines.map((line, i) => (
          <span key={i} className="mask hero-line" style={{ "--i": i } as CSSProperties}>
            <span>{line}</span>
          </span>
        ))}
        <span
          className="mask hero-line"
          style={{ "--i": t.hero.lines.length } as CSSProperties}
        >
          <span>
            {t.hero.lastLine} <em className="hl hero-hl">{t.hero.highlight}</em>
          </span>
        </span>
      </h1>

      <div className="mt-7 flex flex-wrap items-end gap-x-6 gap-y-12 lg:mt-[72px]">
        <div className="flex max-w-[480px] min-w-0 flex-[1_1_380px] flex-col gap-6 lg:gap-7">
          <p
            className="hero-fade text-[17px] text-ink-soft lg:text-[20px] lg:leading-[1.5]"
            style={{ "--delay": "500ms" } as CSSProperties}
          >
            {t.hero.sub}
          </p>
          <span
            className="hero-fade inline-flex items-center gap-2.5 self-start rounded-full border border-[rgb(11_11_15/0.18)] px-3.5 py-2 text-[14px]"
            style={{ "--delay": "1100ms" } as CSSProperties}
          >
            <LiveDot size={8} pulse />
            <span
              className="hero-type"
              style={{ "--chars": t.hero.chip.length, "--delay": "1200ms" } as CSSProperties}
            >
              {t.hero.chip}
            </span>
          </span>
          <div
            className="hero-fade flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3"
            style={{ "--delay": "700ms" } as CSSProperties}
          >
            <Magnetic className="flex sm:inline-flex">
              <a href="#contact" className="btn btn-primary w-full sm:w-auto">
                {t.hero.primary}{" "}
                <span aria-hidden="true" className="arrow arrow-r">
                  →
                </span>
              </a>
            </Magnetic>
            <Magnetic className="flex sm:inline-flex">
              <a href="#work" className="btn btn-outline w-full sm:w-auto">
                {t.hero.secondary}{" "}
                <span aria-hidden="true" className="arrow arrow-d">
                  ↓
                </span>
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1.4_1_520px] justify-end">
          <div className="hero-device xh-lg relative w-full max-w-[720px]">
            <div
              data-tilt
              className="relative pr-6 pb-6 will-change-transform lg:p-[28px_44px_44px_28px]"
            >
              <div className="hero-float">
                <Laptop variant="hero">
                  <Screen
                    src={featured.screen.src}
                    label={t.hero.screen}
                    alt={featured.name}
                    priority
                  />
                </Laptop>
              </div>
              <Phone className="absolute right-0 bottom-0 w-[26%] lg:right-2 lg:bottom-2 lg:w-[23%]">
                <Screen
                  src={featured.phone.src}
                  label={t.hero.phone}
                  alt=""
                  sizes="180px"
                  className="text-[10px]"
                />
              </Phone>
            </div>
            <span className="mono mt-3.5 block text-[10px] text-muted lg:absolute lg:-bottom-1.5 lg:left-7 lg:mt-0">
              <span className="hidden fine:inline">{t.hero.fig}</span>
              <span className="fine:hidden">{t.hero.figTouch}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
