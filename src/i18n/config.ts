export const locales = ["en", "sr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** BCP 47 tags for <html lang> and hreflang. Serbian copy is Latin script. */
export const htmlLang: Record<Locale, string> = { en: "en", sr: "sr-Latn" };

/** Cookie that remembers the visitor's choice; read by `src/proxy.ts`. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A value that exists in every language. */
export type L<T = string> = Record<Locale, T>;

/** Swap the locale prefix of a pathname: `/en/work/x` → `/sr/work/x`. */
export function swapLocale(pathname: string, next: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join("/") || `/${next}`;
}

/** Pathname without its locale prefix: `/sr/work/x` → `/work/x`. */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) parts.splice(1, 1);
  return parts.join("/") || "/";
}
