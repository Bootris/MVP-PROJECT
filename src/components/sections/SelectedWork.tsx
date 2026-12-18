"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useRef, useState, type CSSProperties } from "react";
import { Laptop, Screen } from "@/components/ui/Device";
import { LiveDot } from "@/components/ui/LiveDot";
import { projectCount, projects, type Project } from "@/content/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ, motion } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useShown } from "@/lib/useShown";

const count = projects.length;

/** Display size for the project name in the 440 px column, by its longest word. */
function nameSize(name: string) {
  const longest = Math.max(...name.split(" ").map((w) => w.length));
  return longest <= 9 ? "52px" : longest <= 11 ? "42px" : "36px";
}

/**
 * [02] Selected work · Storyboard B.
 *
 * Desktop with motion: the stage pins for one viewport per project.
 * Scroll rotates the laptop from −18° to +18°, cross-fades its screen
 * from project to project (each fade takes 8% of the scroll), swaps the
 * left column with a 12 px slide and fills the orange progress hairline.
 * When the pin releases, the project index scrolls in under it.
 *
 * Mobile or reduced motion: no pin, no rotation. The same projects
 * are a plain list, each with its own device.
 */
export function SelectedWork() {
  const { t, pick, href } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const pinned = useMediaQuery(MQ.pin);
  const shown = useShown();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.pin, () => {
        const el = root.current;
        if (!el) return;
        const stage = el.querySelector<HTMLElement>("[data-work-stage]");
        const laptop = el.querySelector<HTMLElement>("[data-work-laptop]");
        const bar = el.querySelector<HTMLElement>("[data-work-progress]");
        const light = el.querySelector<HTMLElement>("[data-work-light]");
        const screens = gsap.utils.toArray<HTMLElement>("[data-work-screen]", el);
        if (!stage || !laptop || !bar) return;

        gsap.set(screens, { autoAlpha: (i: number) => (i === 0 ? 1 : 0) });
        gsap.set(laptop, { transformPerspective: 1600, rotationX: 3 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${count * window.innerHeight}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(count - 1, Math.floor(self.progress * count));
              setActive((prev) => (prev === i ? prev : i));
            },
          },
        });

        // One unit of timeline per project.
        tl.fromTo(
          laptop,
          { rotationY: -motion.tiltScroll },
          { rotationY: motion.tiltScroll, duration: count },
          0,
        ).fromTo(bar, { scaleX: 1 / count }, { scaleX: 1, duration: count }, 0);
        if (light) tl.fromTo(light, { xPercent: -70 }, { xPercent: 70, duration: count }, 0);

        const fade = 0.08 * count;
        screens.forEach((screen, i) => {
          if (i > 0) tl.to(screen, { autoAlpha: 1, duration: fade }, i - fade / 2);
        });

        return () => setActive(0);
      });
    },
    { scope: root },
  );

  const current = projects[active];

  return (
    <section ref={root} id="work" className="pt-[72px] pb-10 lg:pt-[140px] lg:pb-20">
      <div
        data-work-stage
        className="pin:flex pin:h-svh pin:flex-col pin:justify-center pin:py-8"
      >
        <div className="mb-9 flex flex-col-reverse gap-3.5 lg:mb-16 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-6 pin:mb-[clamp(20px,4.5vh,64px)]">
          <h2 className="disp text-[36px] lg:text-[clamp(40px,5.4vw,80px)]" data-reveal="lines">
            <span className="mask">
              <span>{t.work.title}</span>
            </span>
          </h2>
          <p className="mono text-muted">
            [02] <span className="pin:hidden">{t.work.label}</span>
            <span className="hidden pin:inline">{t.work.pinned}</span>
          </p>
        </div>

        <div className="pin:grid pin:grid-cols-[minmax(0,440px)_minmax(0,1fr)] pin:items-center pin:gap-12 pin:border-t pin:border-ink pin:py-[clamp(16px,4vh,56px)]">
          <div className="pin:flex pin:flex-col pin:gap-[22px]">
            <div className="mono hidden items-center gap-4 pin:flex">
              <span className="text-orange-deep">
                [{current.n}/{projectCount}]
              </span>
              <span className="relative h-px flex-1 bg-line-strong">
                <i
                  data-work-progress
                  className="absolute top-[-0.5px] left-0 block h-0.5 w-full origin-left bg-orange"
                  style={{ transform: `scaleX(${1 / count})` }}
                />
              </span>
            </div>

            <div className="pin:grid">
              {projects.map((p, i) => (
                <WorkPanel
                  key={p.slug}
                  project={p}
                  state={i === active ? "active" : i < active ? "before" : "after"}
                  pinned={pinned}
                  shown={shown}
                />
              ))}
            </div>
          </div>

          {/* The shared stage device: one laptop, one screen per project */}
          <div className="hidden pin:block">
            <ViewTransition
              name={shown && pinned ? `device-${current.slug}` : undefined}
              share="device-morph"
              default="none"
            >
              <div className="xh relative mx-auto w-full max-w-[min(100%,calc((100svh-420px)*1.6))] p-8">
                <Link
                  href={href(`/work/${current.slug}`)}
                  transitionTypes={["case"]}
                  data-cursor="view"
                  aria-label={`${current.name}: ${t.work.caseStudy}`}
                  className="block"
                >
                  <div data-work-laptop className="will-change-transform">
                    <Laptop variant="work">
                      {projects.map((p, i) => (
                        <div key={p.slug} data-work-screen className={i === 0 ? "" : "invisible"}>
                          <Screen src={p.screen.src} label={pick(p.screen.label)} alt={p.name} />
                        </div>
                      ))}
                      <div
                        data-work-light
                        aria-hidden="true"
                        className="pointer-events-none bg-[linear-gradient(105deg,transparent_38%,rgb(255_255_255/0.16)_50%,transparent_62%)]"
                      />
                    </Laptop>
                  </div>
                </Link>
              </div>
            </ViewTransition>
          </div>
        </div>
      </div>

      {/* Project index: scrolls in when the pin releases */}
      <ol className="hidden border-t border-line pin:block">
        {projects.map((p) => (
          <li
            key={p.slug}
            data-reveal="up"
            className="grid grid-cols-[72px_minmax(0,2.2fr)_minmax(0,3fr)_minmax(0,2.4fr)_120px] items-baseline gap-6 border-b border-line py-[26px]"
          >
            <span className="mono text-muted">[{p.n}]</span>
            <span className="disp text-[clamp(16px,1.55vw,22px)] tracking-[-0.02em]">{p.name}</span>
            <span className="text-[16px] text-ink-soft">{pick(p.pitch)}</span>
            <span className="mono text-[11px] text-muted">{pick(p.tags).join(" · ")}</span>
            <Link
              href={href(`/work/${p.slug}`)}
              transitionTypes={["case"]}
              className="link justify-self-end text-[15px]"
            >
              {t.work.caseStudy} →
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function WorkPanel({
  project: p,
  state,
  pinned,
  shown,
}: {
  project: Project;
  state: "before" | "active" | "after";
  /** In the pinned stage the panels overlap and only the active one is reachable. */
  pinned: boolean;
  /** False while the page is hidden in an <Activity>: see useShown. */
  shown: boolean;
}) {
  const { t, pick, href } = useI18n();
  const status = p.status ? pick(p.status) : t.work.statusPlaceholder;
  const url = href(`/work/${p.slug}`);
  const step = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <article
      data-state={state}
      inert={pinned && state !== "active"}
      className="work-panel flex flex-col gap-3.5 border-t border-ink py-7 lg:grid lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-x-12 lg:gap-y-[22px] lg:py-14 pin:flex pin:gap-[22px] pin:border-0 pin:py-0"
    >
      <div className="mono flex justify-between lg:col-start-1 pin:hidden">
        <span className="text-orange-deep">
          [{p.n}/{projectCount}]
        </span>
        <span className="text-muted lg:hidden">{status}</span>
      </div>

      <div className="lg:col-start-2 lg:row-span-7 lg:row-start-1 lg:self-center pin:hidden">
        <ViewTransition
          name={shown && !pinned ? `device-${p.slug}` : undefined}
          share="device-morph"
          default="none"
        >
          <div className="xh-lg lg:p-8">
            <Link
              href={url}
              transitionTypes={["case"]}
              tabIndex={-1}
              aria-hidden="true"
              className="block"
            >
              <Laptop variant="work">
                <Screen src={p.screen.src} label={pick(p.screen.label)} alt="" />
              </Laptop>
            </Link>
          </div>
        </ViewTransition>
      </div>

      {p.logo && (
        <Image
          src={p.logo.src}
          alt={`${p.name} logo`}
          width={p.logo.width}
          height={p.logo.height}
          style={step(0)}
          className="mt-1.5 h-9 w-auto self-start object-contain lg:col-start-1 lg:mt-0 lg:h-11"
        />
      )}
      <h3
        style={{ ...step(0), "--name-size": nameSize(p.name) } as CSSProperties}
        className="disp mt-1.5 text-[24px] tracking-[-0.03em] lg:col-start-1 lg:mt-0 lg:text-(length:--name-size) lg:tracking-[-0.045em]"
      >
        {p.name}
      </h3>
      <p
        style={step(1)}
        className="text-ink-soft lg:col-start-1 lg:text-[20px] lg:leading-[1.45] lg:text-ink"
      >
        {pick(p.pitch)}
      </p>
      <p style={step(2)} className="hidden text-[15px] text-muted lg:col-start-1 lg:block">
        {pick(p.summary)}
      </p>
      <p className="mono text-[10px] leading-[1.7] text-muted lg:hidden">
        {pick(p.tags).join(" · ")}
      </p>
      <ul style={step(3)} className="hidden flex-wrap gap-2 lg:col-start-1 lg:flex">
        {pick(p.tags).map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <div style={step(4)} className="flex items-center gap-5 lg:col-start-1 lg:mt-2">
        <span className="mono hidden items-center gap-2 text-[11px] lg:inline-flex">
          <LiveDot />
          {status}
        </span>
        <Link
          href={url}
          transitionTypes={["case"]}
          className="link flex min-h-11 items-center font-medium"
        >
          {t.work.caseStudy} →
        </Link>
      </div>
    </article>
  );
}
