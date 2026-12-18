"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "@/components/motion/SmoothScroll";
import { MvpGlyph } from "@/components/ui/MvpGlyph";
import { useI18n } from "@/i18n/I18nProvider";
import { LangSwitch } from "./LangSwitch";

const noop = () => () => {};

/** Full-screen menu for small screens. Rendered in a portal so the hero's transforms never affect it. */
export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  const { t } = useI18n();
  const lenis = useLenis();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      inert={!open}
      className={`fixed inset-0 z-50 flex flex-col bg-paper px-(--margin) transition-[opacity,visibility] duration-200 md:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line py-[18px]">
        <span className="flex items-center gap-2">
          <MvpGlyph className="size-[18px]" />
          <span className="mono text-[12px] font-medium tracking-[0.14em]">MVP PROJECT</span>
        </span>
        <span className="flex items-center gap-3.5">
          <LangSwitch />
          <button
            ref={closeRef}
            type="button"
            aria-label={t.nav.close}
            onClick={onClose}
            className="relative flex size-11 items-center justify-center rounded-full border border-line-strong"
          >
            <i className="absolute h-[1.5px] w-4 rotate-45 bg-ink" />
            <i className="absolute h-[1.5px] w-4 -rotate-45 bg-ink" />
          </button>
        </span>
      </div>

      <nav aria-label={t.nav.label} className="flex flex-1 flex-col justify-center gap-2">
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="flex items-baseline gap-4 border-b border-line py-5"
          >
            <span className="mono text-orange-deep">0{i + 1}</span>
            <span className="disp text-[36px]">{l.label}</span>
          </a>
        ))}
      </nav>

      <a href="#contact" onClick={onClose} className="btn btn-primary mb-8 w-full">
        {t.nav.cta} <span aria-hidden="true">→</span>
      </a>
    </div>,
    document.body,
  );
}
