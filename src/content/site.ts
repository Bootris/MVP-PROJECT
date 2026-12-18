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

  // TODO: images, as paths under /public
  portrait: null as string | null, // 4:5, e.g. "/portrait.jpg"
  zepterLogo: null as string | null, // official file only, e.g. "/logos/zepter.svg"

  coords: "43.32°N 21.90°E",
  timeZone: "Europe/Belgrade",
  utcOffset: "UTC+1",
  year: 2026,

  /** Names in the "Worked with" strip, after the Zepter logo. */
  workedWith: [
    "MVP SRBIJE",
    "IZBORI SRBIJA",
    "NADLEŽAN.RS",
    "FINANSIRANJE PROJEKATA",
    "WIBBLY WOBBLY",
    "SITE-CORE",
  ],

  /** Count-up numbers. `value: null` shows [X]; set a number and it counts up once in view. */
  stats: [
    { value: null, label: { en: "Products in production", sr: "Proizvoda u produkciji" } },
    { value: null, label: { en: "Years shipping", sr: "Godina isporuke" } },
    {
      value: null,
      label: { en: "Users / votes / calls indexed", sr: "Korisnika / glasova / konkursa" },
    },
  ] as { value: number | null; suffix?: string; label: L }[],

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
