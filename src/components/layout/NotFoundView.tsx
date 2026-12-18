"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export function NotFoundView() {
  const { t, href } = useI18n();
  return (
    <main className="wrap flex min-h-svh flex-col justify-center gap-6 py-24">
      <p className="mono text-muted">[404]</p>
      <h1 className="disp text-[clamp(40px,7.2vw,112px)]">{t.notFound.title}</h1>
      <p className="text-ink-soft">{t.notFound.body}</p>
      <Link href={href()} className="btn btn-outline self-start">
        ← {t.notFound.back}
      </Link>
    </main>
  );
}
