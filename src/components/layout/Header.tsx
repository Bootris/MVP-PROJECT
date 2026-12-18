"use client";

import { useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { MvpGlyph } from "@/components/ui/MvpGlyph";
import { useI18n } from "@/i18n/I18nProvider";
import { LangSwitch } from "./LangSwitch";
import { MobileMenu } from "./MobileMenu";

/** Home header: wordmark, section links, EN | SR, orange CTA. */
export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#work", label: t.nav.work },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="flex items-center justify-between gap-3 border-b border-line py-[18px] md:flex-wrap md:gap-6 md:pt-7 md:pb-5">
      <a href="#top" aria-label={t.nav.home} className="flex min-h-11 items-center gap-2 md:gap-2.5">
        <MvpGlyph className="size-[18px] md:size-5" />
        <span className="mono text-[12px] font-medium tracking-[0.14em] md:text-[13px]">
          MVP PROJECT
        </span>
      </a>

      <nav
        aria-label={t.nav.label}
        className="hidden flex-wrap items-center gap-8 text-[15px] md:flex"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="py-2 transition-colors duration-200 hover:text-orange-deep"
          >
            {l.label}
          </a>
        ))}
        <LangSwitch />
        <Magnetic>
          <a href="#contact" className="btn btn-primary btn-sm">
            {t.nav.cta}{" "}
            <span aria-hidden="true" className="arrow arrow-r">
              →
            </span>
          </a>
        </Magnetic>
      </nav>

      <div className="flex items-center gap-3.5 md:hidden">
        <LangSwitch />
        <button
          type="button"
          aria-label={t.nav.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-line-strong"
        >
          <i className="h-[1.5px] w-4 bg-ink" />
          <i className="h-[1.5px] w-4 bg-ink" />
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={links} />
    </header>
  );
}
