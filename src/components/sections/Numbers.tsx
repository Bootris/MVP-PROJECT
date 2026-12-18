"use client";

import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * Numbers. A stat without a value shows [X] (nothing is invented);
 * once a value is set in content/site.ts it counts up when in view.
 */
export function Numbers() {
  const { t, pick } = useI18n();
  return (
    <section
      aria-label={t.numbers.label}
      className="flex flex-col gap-8 border-y border-line py-12 lg:grid lg:grid-cols-3 lg:gap-6 lg:py-20"
    >
      {site.stats.map((stat, i) => (
        <Stat
          key={i}
          value={stat.value}
          display={stat.display ? pick(stat.display) : undefined}
          suffix={stat.suffix}
          label={pick(stat.label)}
        />
      ))}
    </section>
  );
}

/**
 * `value` counts up once in view. `display` is shown as written instead,
 * for figures that are not plain integers ("1,6M", "1st", "0%").
 */
export function Stat({
  value,
  display,
  suffix,
  label,
}: {
  value: number | null;
  display?: string;
  suffix?: string;
  label: string;
}) {
  return (
    <div data-reveal="up">
      <div className="disp text-[64px] tabular-nums lg:text-[96px]">
        {display !== undefined ? (
          display
        ) : value === null ? (
          "[X]"
        ) : (
          <>
            <span data-count={value}>{value.toLocaleString("en-US")}</span>
            {suffix}
          </>
        )}
      </div>
      <div className="mono mt-2 text-muted lg:mt-3">{label}</div>
    </div>
  );
}
