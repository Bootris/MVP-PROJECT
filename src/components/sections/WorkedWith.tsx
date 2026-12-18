"use client";

import { useI18n } from "@/i18n/I18nProvider";

/**
 * [01] Experience strip. The employer is described, never named: no
 * company name, logo or link anywhere on the site.
 */
export function WorkedWith() {
  const { t } = useI18n();
  return (
    <section
      aria-label={t.worked.label}
      className="flex flex-col gap-[18px] border-b border-line py-6 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-10 lg:gap-y-6 lg:py-8"
    >
      <span className="mono text-muted">[01] {t.worked.label}</span>
      <span aria-hidden="true" className="hidden h-7 w-px bg-[rgb(11_11_15/0.18)] lg:block" />
      <ul className="mono flex flex-wrap items-center gap-x-[22px] gap-y-3 text-[11px] tracking-[0.1em] text-[#4a4a50] lg:flex-1 lg:gap-x-9 lg:gap-y-5 lg:text-[13px] lg:tracking-[0.12em]">
        {t.worked.items.map((item, i) => (
          <li key={item} className="flex items-center gap-x-[22px] lg:gap-x-9">
            {i > 0 && (
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
