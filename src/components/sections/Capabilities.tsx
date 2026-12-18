"use client";

import { SplitLines } from "@/components/ui/SplitLines";
import { useI18n } from "@/i18n/I18nProvider";

/** [04] What I do: four large cards. */
export function Capabilities() {
  const { t } = useI18n();
  return (
    <section aria-label={t.capabilities.label} className="border-t border-line py-16 lg:py-[100px]">
      <p className="mono mb-3.5 text-muted lg:mb-4">
        [04] <span data-reveal="type">{t.capabilities.label}</span>
      </p>
      <h2
        className="disp mb-8 text-[32px] lg:mb-14 lg:text-[clamp(40px,5.4vw,80px)]"
        data-reveal="lines"
      >
        <SplitLines lines={t.capabilities.title} />
      </h2>
      <div className="grid gap-3 lg:grid-cols-2 lg:gap-6">
        {t.capabilities.items.map((item, i) => (
          <article
            key={i}
            data-reveal="up"
            className="flex flex-col rounded-[6px] border border-[rgb(11_11_15/0.12)] bg-card p-6 lg:min-h-[260px] lg:justify-between lg:gap-8 lg:p-10"
          >
            <span className="mono text-orange-deep">0{i + 1}</span>
            <div>
              <h3 className="disp mt-[18px] mb-2.5 text-[20px] tracking-[-0.03em] lg:mt-0 lg:mb-3.5 lg:text-[30px]">
                {item.title}
              </h3>
              <p className="text-ink-soft">{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
