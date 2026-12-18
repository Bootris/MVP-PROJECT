"use client";

import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { htmlLang, locales, swapLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

/**
 * EN | SR. Real links (so each language has a crawlable URL and it works
 * without JavaScript); with JavaScript the copy swaps in place instead.
 */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  const pathname = usePathname();

  return (
    <span role="group" aria-label={t.nav.language} className={`mono text-muted ${className}`}>
      {locales.map((l, i) => (
        <Fragment key={l}>
          {i > 0 ? <span aria-hidden="true"> | </span> : null}
          <a
            href={swapLocale(pathname, l)}
            hrefLang={htmlLang[l]}
            lang={htmlLang[l]}
            aria-current={l === locale ? "true" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              if (l !== locale) setLocale(l);
            }}
            className={`relative inline-block py-3 transition-colors duration-200 after:absolute after:-inset-x-2 after:inset-y-0 ${
              l === locale ? "font-medium text-ink" : "hover:text-ink"
            }`}
          >
            {l.toUpperCase()}
          </a>
        </Fragment>
      ))}
    </span>
  );
}
