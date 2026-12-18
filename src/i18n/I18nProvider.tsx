"use client";

import {
  addTransitionType,
  createContext,
  startTransition,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { dictionaries, type Dictionary } from "@/content/dictionaries";
import { LOCALE_COOKIE, htmlLang, swapLocale, type L, type Locale } from "./config";

type I18n = {
  locale: Locale;
  t: Dictionary;
  /** Pick the current language out of a `{ en, sr }` value. */
  pick: <T>(value: L<T>) => T;
  /** Prefix an internal path with the current locale. */
  href: (path?: string) => string;
  setLocale: (next: Locale) => void;
};

const I18nContext = createContext<I18n | null>(null);

/**
 * Holds the active language. The EN | SR switch swaps copy in place:
 * no navigation, no remount, scroll position and pinned sections stay
 * where they are. The URL prefix, <html lang> and a cookie follow, so
 * a refresh or the next visit opens in the same language.
 */
export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = htmlLang[next];
    const { pathname, search, hash } = window.location;
    window.history.replaceState(null, "", swapLocale(pathname, next) + search + hash);
    startTransition(() => {
      addTransitionType("lang");
      setLocaleState(next);
    });
  }, []);

  const value = useMemo<I18n>(
    () => ({
      locale,
      t: dictionaries[locale],
      pick: (v) => v[locale],
      href: (path = "") => `/${locale}${path}`,
      setLocale,
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
