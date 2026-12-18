"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * [01] Worked with. Zepter appears as a logo only: no description, no
 * link, no claims. Until the official file is set in content/site.ts
 * the slot stays a labelled placeholder.
 */
export function WorkedWith() {
  const { t } = useI18n();
  return (
    <section
      aria-label={t.worked.label}
      className="flex flex-col gap-[18px] border-b border-line py-6 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-10 lg:gap-y-6 lg:py-8"
    >
      <span className="mono text-muted">[01] {t.worked.label}</span>
      {site.zepterLogo ? (
        <Image
          src={site.zepterLogo}
          alt="Zepter"
          width={120}
          height={36}
          className="h-[34px] w-[112px] object-contain grayscale transition-[filter] duration-300 hover:grayscale-0 lg:h-9 lg:w-[120px]"
        />
      ) : (
        <div className="slot h-[34px] w-[112px] bg-line-faint text-[10px] lg:h-9 lg:w-[120px] lg:text-[11px]">
          {t.worked.zepter}
        </div>
      )}
      <span aria-hidden="true" className="hidden h-7 w-px bg-[rgb(11_11_15/0.18)] lg:block" />
      <ul className="mono flex flex-wrap items-center gap-x-[22px] gap-y-3 text-[11px] tracking-[0.1em] text-[#4a4a50] lg:flex-1 lg:gap-x-9 lg:gap-y-5 lg:text-[13px] lg:tracking-[0.12em]">
        {site.workedWith.map(({ name, logo }) => (
          <li key={name} className="group flex items-center gap-2.5">
            {logo && (
              <Image
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                className="h-6 w-auto object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 lg:h-8"
              />
            )}
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
