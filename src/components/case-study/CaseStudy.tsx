"use client";

import Link from "next/link";
import { ViewTransition } from "react";
import { Footer } from "@/components/layout/Footer";
import { GridOverlay } from "@/components/layout/GridOverlay";
import { LangSwitch } from "@/components/layout/LangSwitch";
import { Magnetic } from "@/components/motion/Magnetic";
import { Stat } from "@/components/sections/Numbers";
import { Laptop, Phone, Screen } from "@/components/ui/Device";
import { LiveDot } from "@/components/ui/LiveDot";
import { SplitLines } from "@/components/ui/SplitLines";
import { getNextProject, projectCount, type Project } from "@/content/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { useShown } from "@/lib/useShown";
import { Architecture } from "./Architecture";

/**
 * Case study template (design/Case-study.dc.html):
 * hero with the device that expanded from the home page → mono spec
 * sheet → problem → what I built → architecture → outcome → next project.
 * Sections without copy yet render visible placeholders.
 */
export function CaseStudy({ project: p }: { project: Project }) {
  const { t, pick, href } = useI18n();
  const cs = p.caseStudy;
  const next = getNextProject(p.slug);
  const shown = useShown();
  const status = p.status ? pick(p.status) : t.work.statusPlaceholder;
  const badge = cs.badge ? pick(cs.badge) : null;
  const badgeClass =
    "mono self-start rounded-[4px] border border-ink px-[9px] py-[5px] text-[10px] lg:px-2.5 lg:py-1.5 lg:text-[11px]";

  const spec = [
    { label: t.cs.role, value: pick(cs.spec.role) },
    { label: t.cs.stack, value: cs.spec.stack, wide: true },
    {
      label: t.cs.status,
      value: (
        <span className="flex items-center gap-1.5 lg:gap-2">
          <LiveDot />
          {status}
        </span>
      ),
    },
    { label: t.cs.year, value: cs.spec.year ?? t.cs.placeholder.year },
    { label: t.cs.domain, value: cs.spec.domain ?? t.cs.placeholder.domain },
  ];

  const features =
    cs.features ??
    [1, 2, 3].map((n) => ({
      title: { en: `${t.cs.placeholder.feature} 0${n}`, sr: `${t.cs.placeholder.feature} 0${n}` },
      body: { en: t.cs.placeholder.featureBody, sr: t.cs.placeholder.featureBody },
      shot: {
        src: null,
        label: { en: t.cs.placeholder.shot, sr: t.cs.placeholder.shot },
      },
    }));

  return (
    <div className="relative">
      <GridOverlay />
      <div className="wrap relative">
        <header className="flex items-center justify-between gap-6 border-b border-line py-3.5 lg:flex-wrap lg:pt-7 lg:pb-5">
          <Link
            href={href("#work")}
            className="mono flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-orange-deep lg:gap-2.5"
          >
            <span aria-hidden="true">←</span>
            <span className="hidden lg:inline">MVP PROJECT /</span>
            {t.cs.back} / [{p.n}/{projectCount}]
          </Link>
          <nav aria-label={t.nav.label} className="flex items-center gap-7 text-[15px]">
            <LangSwitch />
            <Magnetic className="hidden lg:inline-flex">
              <Link href={href("#contact")} className="btn btn-primary btn-sm">
                {t.nav.cta}{" "}
                <span aria-hidden="true" className="arrow arrow-r">
                  →
                </span>
              </Link>
            </Magnetic>
          </nav>
        </header>

        <main id="main">
          {/* Hero */}
          <section className="pt-9 pb-10 lg:pt-[72px] lg:pb-16">
            <div className="mb-7 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-6">
              {badge ? <span className={`${badgeClass} lg:hidden`}>{badge}</span> : null}
              <h1
                className="disp text-[48px] lg:text-[clamp(56px,8.4vw,128px)]"
                data-reveal="lines"
                data-reveal-delay="0.35"
              >
                <SplitLines lines={p.nameLines} />
              </h1>
              <div
                className="flex max-w-[420px] flex-col gap-4"
                data-reveal="up"
                data-reveal-delay="0.5"
              >
                {badge ? <span className={`${badgeClass} hidden lg:inline-block`}>{badge}</span> : null}
                <p className="text-[18px] lg:text-[20px] lg:leading-[1.45]">{pick(p.pitch)}</p>
              </div>
            </div>

            <ViewTransition name={shown ? `device-${p.slug}` : undefined} share="device-morph" default="none">
              <div className="xh-lg relative pr-5 pb-5 lg:p-3">
                <Laptop variant="case" ratio="var(--case-ratio)" className="[--case-ratio:16/10] lg:[--case-ratio:16/9]">
                  <Screen
                    src={cs.hero.src}
                    label={pick(cs.hero.label)}
                    alt={p.name}
                    sizes="(min-width: 1440px) 1280px, 100vw"
                    priority
                    className="lg:text-[12px]"
                  />
                </Laptop>
                <Phone className="absolute right-0 bottom-0 w-[28%] lg:hidden">
                  <Screen src={p.phone.src} label="" alt="" sizes="110px" />
                </Phone>
              </div>
            </ViewTransition>
            <p className="mono mt-4 hidden text-[10px] text-muted lg:block">
              FIG.01 · {pick(cs.hero.label)}
            </p>
          </section>

          {/* Spec sheet */}
          <section
            aria-label={t.cs.spec}
            className="mono grid grid-cols-2 gap-x-4 gap-y-5 border-t border-b border-t-ink border-b-line py-[22px] lg:grid-cols-5 lg:gap-6 lg:py-7"
          >
            {spec.map((item) => (
              <div key={item.label} className={item.wide ? "order-last col-span-2 lg:order-none lg:col-span-1" : ""}>
                <div className="mb-1.5 text-[10px] text-muted lg:mb-2">{item.label}</div>
                <div className="text-[13px] lg:text-[14px]">
                  <span data-reveal="type" data-reveal-delay="0.9" className="inline-block">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </section>

          {/* Problem */}
          <section
            aria-label={t.cs.problem}
            className="py-14 lg:grid lg:grid-cols-12 lg:gap-6 lg:py-[120px]"
          >
            <p className="mono mb-5 text-muted lg:col-span-3 lg:mb-0">[01] {t.cs.problem}</p>
            <div className="lg:col-span-8">
              <p
                className="disp mb-5 text-[26px] leading-[1.15] tracking-[-0.035em] lg:mb-8 lg:text-[40px] lg:leading-[1.12]"
                data-reveal="up"
              >
                {cs.problem ? pick(cs.problem.lead) : t.cs.placeholder.problemLead}
              </p>
              <p className="max-w-[720px] text-ink-soft lg:text-[19px] lg:leading-[1.6]" data-reveal="up">
                {cs.problem ? pick(cs.problem.body) : t.cs.placeholder.problemBody}
              </p>
            </div>
          </section>

          {/* What I built */}
          <section aria-label={t.cs.built} className="pb-14 lg:pb-[120px]">
            <div className="mb-7 flex flex-col-reverse gap-3.5 lg:mb-12 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-6">
              <h2 className="disp text-[32px] lg:text-[64px]" data-reveal="lines">
                <span className="mask">
                  <span>{t.cs.built}</span>
                </span>
              </h2>
              <p className="mono text-muted">
                [02] {features.length} {t.cs.builtLabel}
              </p>
            </div>
            <div className="grid gap-9 lg:grid-cols-3 lg:gap-6">
              {features.map((f, i) => (
                <article key={i} className="flex flex-col gap-3 lg:gap-5" data-reveal="up">
                  <div className="xh-lg lg:p-3">
                    <div className="aspect-[4/3]">
                      <Screen
                        src={f.shot.src}
                        label={pick(f.shot.label)}
                        alt={pick(f.title)}
                        sizes="(min-width: 1024px) 420px, 100vw"
                      />
                    </div>
                  </div>
                  <span className="mono text-orange-deep">F.0{i + 1}</span>
                  <h3 className="disp text-[20px] tracking-[-0.03em] lg:text-[24px]">
                    {pick(f.title)}
                  </h3>
                  <p className="text-ink-soft">{pick(f.body)}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section
            aria-label={t.cs.architecture}
            className="border-t border-line py-14 lg:pt-24 lg:pb-[120px]"
          >
            <div className="mb-7 flex flex-col-reverse gap-3.5 lg:mb-14 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-6">
              <h2 className="disp text-[32px] lg:text-[64px]" data-reveal="lines">
                <span className="mask">
                  <span>{t.cs.architecture}</span>
                </span>
              </h2>
              <p className="mono text-muted">[03] {t.cs.dataFlow}</p>
            </div>
            {cs.architecture ? (
              <Architecture data={cs.architecture} />
            ) : (
              <div className="slot aspect-[16/9] rounded-[4px] border border-dashed border-line-strong bg-transparent lg:aspect-[1312/380]">
                {t.cs.placeholder.diagram}
              </div>
            )}
          </section>

          {/* Outcome */}
          <section aria-label={t.cs.outcome} className="border-t border-ink py-14 lg:py-24">
            <p className="mono mb-7 text-muted lg:mb-12">[04] {t.cs.outcome}</p>
            <div className="flex flex-col gap-7 lg:grid lg:grid-cols-3 lg:gap-6">
              {cs.outcome.map((o, i) => (
                <Stat
                  key={i}
                  value={o.value}
                  display={o.display ? pick(o.display) : undefined}
                  suffix={o.suffix}
                  label={pick(o.label)}
                />
              ))}
            </div>
          </section>
        </main>

        {/* Next project */}
        <Link
          href={href(`/work/${next.slug}`)}
          transitionTypes={["case"]}
          className="group block border-t border-line pt-14 pb-16 lg:pt-24 lg:pb-[120px]"
        >
          <span className="mono mb-5 block text-muted lg:mb-8">
            {t.cs.next} · [{next.n}/{projectCount}]
            <span className="hidden lg:inline"> · {t.cs.continue}</span>
          </span>
          <span className="disp block text-[34px] lg:text-[clamp(56px,8.4vw,128px)]">
            {next.name}{" "}
            <span className="inline-block text-orange transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
              →
            </span>
          </span>
        </Link>

        <Footer clock={false} />
      </div>
    </div>
  );
}
