"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

/** [06] About: portrait in a crosshair frame, short text. */
export function About() {
  const { t } = useI18n();
  return (
    <section
      id="about"
      className="flex flex-col border-t border-line py-16 lg:flex-row lg:flex-wrap lg:items-center lg:gap-16 lg:py-[120px]"
    >
      <p className="mono mb-6 text-muted lg:hidden">[06] {t.about.label}</p>
      <div className="xh-portrait lg:flex-[0_1_420px]" data-reveal="up">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt={site.owner}
            width={840}
            height={1050}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
        ) : (
          <div className="slot aspect-[4/5] w-full lg:text-[12px]">{t.about.portrait}</div>
        )}
      </div>
      <div className="lg:max-w-[620px] lg:flex-[1_1_420px]">
        <p className="mono mb-6 hidden text-muted lg:block">
          [06] <span data-reveal="type">{t.about.label}</span>
        </p>
        <h2 className="disp mt-8 mb-[18px] text-[32px] lg:mt-0 lg:mb-8 lg:text-[52px]" data-reveal="lines">
          <span className="mask">
            <span>{site.owner}</span>
          </span>
        </h2>
        <p className="mb-3.5 text-[18px] lg:mb-5 lg:text-[21px] lg:leading-[1.5]" data-reveal="up">
          {t.about.lead}
        </p>
        <p className="text-muted" data-reveal="up">
          {t.about.body}
        </p>
        <div className="mono mt-10 hidden flex-wrap gap-6 text-[11px] text-muted lg:flex">
          <span>{t.about.base}</span>
          <span>{site.coords}</span>
          <span>{site.utcOffset}</span>
        </div>
      </div>
    </section>
  );
}
