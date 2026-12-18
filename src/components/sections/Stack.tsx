"use client";

import { Fragment } from "react";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

/** Stack: a mono marquee on desktop, a static wrapped list on mobile or with reduced motion. */
export function Stack() {
  const { t } = useI18n();
  const row = (hidden: boolean) =>
    site.stack.map((item) => (
      <Fragment key={`${hidden}-${item}`}>
        <span>{item}</span>
        <span>·</span>
      </Fragment>
    ));

  return (
    <section aria-label={t.stack.label}>
      <ul className="mono flex flex-wrap gap-x-4 gap-y-2 py-6 text-[12px] text-ink-soft lg:motion-safe:hidden">
        {site.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="-mx-(--margin) hidden overflow-hidden py-9 lg:motion-safe:block"
      >
        <div className="marquee-track mono flex w-max gap-10 pr-10 text-[15px] tracking-[0.1em] text-ink-soft">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
