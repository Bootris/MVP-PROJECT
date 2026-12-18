"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { community } from "@/content/community";
import { useI18n } from "@/i18n/I18nProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

const total = String(community.length).padStart(2, "0");

/**
 * [03] Community projects · Storyboard C.
 *
 * Desktop with motion: the section pins for 200vh and vertical scroll
 * drives the rail sideways. The first card enters from the right, the
 * text card lands on the right edge, then the pin releases. Scroll
 * velocity leans the cards up to 2°, easing back when scrolling stops,
 * and a logo turns from grayscale to color while its card is centered.
 *
 * Mobile or reduced motion: a native, swipeable rail with snap points.
 */
export function CommunityRail() {
  const { t, pick } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const stage = el.querySelector<HTMLElement>("[data-rail-stage]");
      const viewport = el.querySelector<HTMLElement>("[data-rail-viewport]");
      const track = el.querySelector<HTMLElement>("[data-rail-track]");
      const fill = el.querySelector<HTMLElement>("[data-rail-fill]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-rail-card]", el);
      if (!stage || !viewport || !track || !fill) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.pin, () => {
        const margin = () => parseFloat(getComputedStyle(viewport).marginRight) * -1 || 0;
        const from = () => Math.round((viewport.clientWidth - margin()) * 0.42);
        const to = () => Math.min(0, viewport.clientWidth - margin() - track.scrollWidth);

        const lean = { skew: 0 };
        const setSkew = gsap.quickSetter(cards, "skewX", "deg");
        const clampSkew = gsap.utils.clamp(-2, 2);

        // Runs on the scrubbed timeline, so it follows the rail as drawn
        // on screen and not the raw scroll position ahead of it.
        const sync = (progress: number) => {
          const mid = window.innerWidth / 2;
          cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const distance = Math.abs(rect.left + rect.width / 2 - mid);
            card.toggleAttribute("data-centered", distance < rect.width * 0.4);
          });
          const index = Math.min(cards.length - 1, Math.floor(progress * cards.length));
          setCurrent((prev) => (prev === index ? prev : index));
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${2 * window.innerHeight}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const skew = clampSkew(self.getVelocity() / -450);
              if (Math.abs(skew) > Math.abs(lean.skew)) {
                lean.skew = skew;
                gsap.to(lean, {
                  skew: 0,
                  duration: 0.8,
                  ease: "power3",
                  overwrite: true,
                  onUpdate: () => setSkew(lean.skew),
                });
              }
            },
          },
        });
        tl.fromTo(track, { x: from }, { x: to }, 0).fromTo(
          fill,
          { scaleX: 1 / cards.length },
          { scaleX: 1 },
          0,
        );
        tl.eventCallback("onUpdate", () => sync(tl.progress()));

        return () => {
          cards.forEach((card) => card.removeAttribute("data-centered"));
          setCurrent(0);
        };
      });

      // Native rail: keep the counter and the progress line in step with the swipe.
      mm.add(`not all and ${MQ.pin}`, () => {
        const onScroll = () => {
          const max = viewport.scrollWidth - viewport.clientWidth;
          const progress = max > 0 ? viewport.scrollLeft / max : 0;
          const share = 1 / cards.length;
          fill.style.transform = `scaleX(${share + (1 - share) * progress})`;
          const index = Math.round(progress * (cards.length - 1));
          setCurrent((prev) => (prev === index ? prev : index));
        };
        viewport.addEventListener("scroll", onScroll, { passive: true });
        return () => {
          viewport.removeEventListener("scroll", onScroll);
          fill.style.transform = "";
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={t.community.title}>
      <div
        data-rail-stage
        className="pt-14 pb-[72px] lg:pt-[100px] lg:pb-[120px] pin:flex pin:h-svh pin:flex-col pin:justify-center pin:py-10"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-6 lg:mb-12 pin:mb-[clamp(20px,4.5vh,48px)]">
          <div>
            <p className="mono mb-3.5 text-muted lg:mb-4">
              [03] <span data-reveal="type">{t.community.kicker}</span>
            </p>
            <h2 className="disp text-[36px] lg:text-[clamp(40px,5.4vw,80px)]" data-reveal="lines">
              <span className="mask">
                <span>{t.community.title}</span>
              </span>
            </h2>
            <p
              className="mt-4 max-w-[600px] text-ink-soft lg:mt-6 lg:text-[17px] pin:mt-[clamp(12px,2.5vh,24px)]"
              data-reveal="up"
            >
              {t.community.platform}
            </p>
          </div>
          <p className="mono hidden text-muted pin:block">{t.community.hint}</p>
        </div>

        <div
          data-rail-viewport
          data-lenis-prevent-touch
          className="-mr-(--margin) snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] pin:snap-none pin:overflow-visible"
        >
          <div data-rail-track className="flex w-max gap-3.5 pr-(--margin) lg:gap-6 pin:pr-0 pin:will-change-transform">
            {community.map((c) =>
              c.logo ? (
                <article
                  key={c.id}
                  data-rail-card
                  className="rail-card flex w-[290px] shrink-0 snap-start flex-col gap-3.5 rounded-[6px] border border-[rgb(11_11_15/0.12)] bg-card p-[22px] lg:w-[450px] lg:gap-[22px] lg:p-8"
                >
                  <div className="flex h-[110px] items-center justify-center bg-slot-soft p-5 lg:h-40 lg:p-7">
                    <Image
                      src={c.logo.src}
                      alt={`${c.name} ${t.community.logo}`}
                      width={c.logo.width}
                      height={c.logo.height}
                      className="rail-logo h-full w-auto object-contain"
                    />
                  </div>
                  <div className="mono hidden text-[11px] text-muted lg:block">
                    [{c.letter}] {pick(c.kind)}
                  </div>
                  <h3 className="disp text-[22px] tracking-[-0.03em] lg:text-[30px]">{c.name}</h3>
                  <p className="text-[15px] text-ink-soft lg:text-[17px]">{pick(c.body)}</p>
                </article>
              ) : (
                <article
                  key={c.id}
                  data-rail-card
                  className="rail-card flex w-[260px] shrink-0 snap-start flex-col justify-between gap-3.5 rounded-[6px] border border-ink p-[22px] lg:w-[400px] lg:gap-[22px] lg:p-8"
                >
                  <div className="mono text-muted lg:text-[11px]">
                    [{c.letter}] {pick(c.kind)}
                  </div>
                  <h3 className="disp text-[30px] lg:text-[44px] lg:tracking-[-0.04em]">
                    {c.name.split(" ").map((word, i) => (
                      <span key={i} className="block">
                        {word}
                      </span>
                    ))}
                  </h3>
                  <p className="text-[15px] text-ink-soft lg:text-[17px]">{pick(c.body)}</p>
                  {c.keywords ? (
                    <ul className="mono hidden gap-4 text-[11px] lg:flex">
                      {pick(c.keywords).map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ),
            )}
          </div>
        </div>

        <div className="mono mt-5 flex items-center gap-3 text-muted lg:mt-8 lg:gap-4 lg:text-[11px]">
          <span>
            {String(current + 1).padStart(2, "0")} / {total}
          </span>
          <span className="h-px flex-1 bg-[rgb(11_11_15/0.15)]">
            <i
              data-rail-fill
              className="block h-px w-full origin-left bg-ink"
              style={{ transform: `scaleX(${1 / community.length})` }}
            />
          </span>
          <span className="pin:hidden">{t.community.swipe}</span>
        </div>
      </div>
    </section>
  );
}
