import type { L } from "@/i18n/config";

/**
 * Site-wide facts. Everything set to `null` renders as a visible
 * placeholder ([EMAIL], [X], a tinted picture slot) until you fill it in.
 * Nothing here is invented.
 */
export const site = {
  name: "MVP Project",
  owner: "Boris Bončić",
  /** Used for canonical URLs, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // TODO: contact details
  email: null as string | null, // e.g. "hello@example.com"
  linkedin: null as string | null, // full URL
  github: null as string | null, // full URL

  // TODO: image, as a path under /public
  portrait: null as string | null, // 4:5, e.g. "/portrait.jpg"

  coords: "43.32°N 21.90°E",
  timeZone: "Europe/Belgrade",
  utcOffset: "UTC+1",
  year: 2026,

  /**
   * Home page numbers. A `value` counts up once in view; `display` is
   * shown as written. `value: null` without `display` shows [X].
   * The employer is never named anywhere on the site.
   */
  stats: [
    {
      // MVP Srbije, Izbori Srbija, Nadležan.rs, Finansiranje projekata,
      // FK Železničar Niš, Tereni Medijane, Nova Generacija.
      value: 7,
      label: { en: "Products and client sites", sr: "Proizvoda i klijentskih sajtova" },
    },
    {
      // izbori-rs: database/data/nis-2026-polling-stations.csv, 197 rows.
      value: 197,
      label: { en: "Polling stations in the pilot", sr: "Biračkih mesta u pilotu" },
    },
    {
      value: null,
      display: { en: "1.6M", sr: "1,6M" },
      label: {
        en: "Lines of code on a production e-commerce platform",
        sr: "Linija koda na produkcionoj e-commerce platformi",
      },
    },
  ] as { value: number | null; display?: L; suffix?: string; label: L }[],

  stack: [
    "Laravel",
    "Go",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "SQLite",
    "Python",
    "Docker",
    "Filament",
    "Tailwind",
    "Claude API",
  ],
} as const;
