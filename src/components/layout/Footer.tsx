"use client";

import { Clock } from "@/components/ui/Clock";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";
import { LangSwitch } from "./LangSwitch";

export function Footer({ clock = true }: { clock?: boolean }) {
  const { t } = useI18n();
  return (
    <footer className="mono flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4 pb-6 text-[10px] text-muted lg:gap-x-10 lg:pt-5 lg:pb-7 lg:text-[11px]">
      <span className="font-medium tracking-[0.14em] text-ink">MVP PROJECT</span>
      <span>© {site.year}</span>
      <span>{t.footer.place}</span>
      <LangSwitch className="text-[10px] lg:text-[11px]" />
      {clock ? (
        <span className="lg:ml-auto">
          <Clock />
        </span>
      ) : null}
    </footer>
  );
}
