"use client";

import { Clock } from "@/components/ui/Clock";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

/** The mono system line under the header: status, coordinates, build, local time. */
export function StatusBar() {
  const { t } = useI18n();
  return (
    <div className="mono hero-fade flex flex-wrap justify-between gap-x-7 gap-y-1 py-2.5 text-[10px] text-muted lg:justify-start lg:py-3 lg:text-[11px]">
      <span>
        {t.status.sys}: <b className="font-medium text-ink">{t.status.live}</b>
      </span>
      <span>{site.coords}</span>
      <span className="hidden lg:inline">
        {t.status.build} {process.env.NEXT_PUBLIC_BUILD_HASH}
      </span>
      <span className="hidden lg:inline">
        {t.status.rev} {process.env.NEXT_PUBLIC_BUILD_REV}
      </span>
      <span className="lg:ml-auto">
        <span className="hidden lg:inline">{t.status.local} </span>
        <Clock zoneClassName="hidden lg:inline" />
      </span>
    </div>
  );
}
