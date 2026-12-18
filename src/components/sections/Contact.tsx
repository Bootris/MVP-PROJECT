"use client";

import { useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitLines } from "@/components/ui/SplitLines";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

const field =
  "border-0 border-b border-ink bg-transparent py-2 text-[18px] outline-none transition-colors duration-200 focus-visible:border-orange lg:py-2.5 lg:text-[20px]";

/**
 * [07] Contact. There is no backend: sending opens the visitor's email
 * app with the message filled in. Set `email` in content/site.ts.
 */
export function Contact() {
  const { t } = useI18n();
  const [note, setNote] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.email) {
      setNote(t.contact.missing);
      return;
    }
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `${t.contact.subject}: ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote(t.contact.opened);
  }

  return (
    <section id="contact" className="border-t border-ink pt-[72px] pb-14 lg:pt-[140px] lg:pb-[120px]">
      <p className="mono mb-6 text-muted lg:mb-10">
        [07] <span data-reveal="type">{t.contact.label}</span>
      </p>
      <h2
        className="disp mb-10 max-w-[1200px] text-[40px] lg:mb-20 lg:text-[clamp(48px,7.2vw,112px)]"
        data-reveal="lines"
      >
        <SplitLines lines={t.contact.title} />
      </h2>

      <div className="flex flex-col gap-10 lg:flex-row lg:flex-wrap lg:gap-16">
        <ul className="flex flex-col gap-3 text-[18px] lg:flex-[1_1_320px] lg:gap-[18px] lg:text-[20px]">
          <li>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            ) : (
              <span className="link">{t.contact.emailPlaceholder}</span>
            )}
          </li>
          <li>
            <ExternalLink href={site.linkedin} label="LinkedIn" />
          </li>
          <li>
            <ExternalLink href={site.github} label="GitHub" />
          </li>
        </ul>

        <form onSubmit={onSubmit} className="flex flex-col gap-[22px] lg:flex-[1.4_1_480px] lg:gap-7">
          <label className="flex flex-col gap-1.5 lg:gap-2">
            <span className="mono text-muted">{t.contact.name}</span>
            <input type="text" name="name" autoComplete="name" required className={field} />
          </label>
          <label className="flex flex-col gap-1.5 lg:gap-2">
            <span className="mono text-muted">{t.contact.email}</span>
            <input type="email" name="email" autoComplete="email" required className={field} />
          </label>
          <label className="flex flex-col gap-1.5 lg:gap-2">
            <span className="mono text-muted">{t.contact.message}</span>
            <textarea name="message" rows={3} required className={`${field} resize-none`} />
          </label>
          <Magnetic className="flex lg:inline-flex lg:self-start">
            <button type="submit" className="btn btn-primary w-full lg:w-auto">
              {t.contact.send}{" "}
              <span aria-hidden="true" className="arrow arrow-r">
                →
              </span>
            </button>
          </Magnetic>
          <p role="status" className="mono min-h-[1.5em] text-muted">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}

function ExternalLink({ href, label }: { href: string | null; label: string }) {
  if (!href) return <span className="link">{label} ↗</span>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link">
      {label} ↗
    </a>
  );
}
