# MVP Project: portfolio

Portfolio of Boris Bončić. Next.js 16 (App Router), Tailwind v4, GSAP ScrollTrigger and Lenis, in English and Serbian.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root redirects to `/en` or `/sr` (remembered choice first, then the browser language).

Set `NEXT_PUBLIC_SITE_URL` to the production origin before deploying. It feeds canonical URLs, the sitemap and Open Graph.

## Filling in content

All copy and data live in `src/content`. Anything left as `null` renders as a visible placeholder (`[EMAIL]`, `[X]`, `[STATUS]`, a tinted slot with a label), so nothing on the site is invented.

| What | Where |
|---|---|
| Email, LinkedIn, GitHub | `src/content/site.ts`: `email`, `linkedin`, `github` |
| Portrait (4:5) | put the file in `public/`, set `portrait` in `site.ts` |
| The three numbers on the home page | `stats` in `site.ts`: `value` counts up once in view, `display` is shown as written |
| Project screenshots | put files in `public/screens/`, set `screen.src`, `phone.src` and `caseStudy.hero.src` in `src/content/projects.ts` |
| Project status next to the live dot | `status` in `projects.ts` |
| Case study copy | `caseStudy` in `projects.ts`: `problem`, `features`, `architecture`, `outcome` (same `value` / `display` rule) |
| Community cards | `src/content/community.ts` |
| Interface strings | `src/content/dictionaries/en.ts` and `sr.ts` |

Laptop screens are 16:10, the phone is roughly 9:19, feature shots are 4:3.

A case study with `draft: true` is marked `noindex` and left out of the sitemap. All four are written out; every fact in them was checked against the project's repository. The employer is described but never named, anywhere on the site.

Site-core is not a selected-work project (it is a headless backend with no frontend to show). It appears in the community section, which lists the client sites built on it.

The contact form opens the visitor's mail app with the message filled in. It needs `email` in `site.ts`; until then it says so instead of sending.

## Structure

```
design/                 Claude Design export, reference only
brand/                  mark, lockup and source logos
public/logos, screens   images served by the site
src/app/[lang]          routes: home, work/[slug], not-found
src/proxy.ts            language redirect for un-prefixed URLs
src/content             site facts, projects, community, dictionaries
src/i18n                locales and the in-place language switch
src/components/ui       mark, devices, clock, small pieces
src/components/layout   header, status bar, footer, menus
src/components/sections home page sections
src/components/case-study  case study template and diagram
src/components/motion   smooth scroll, reveals, cursor, page shell
src/lib                 GSAP setup, motion tokens, media queries
```

Design tokens (colors, type, grid, motion) are in `src/app/globals.css` and `src/lib/motion.ts`, taken from `design/System.dc.html`.

## Motion

Follows `design/Storyboard.dc.html`: hero load sequence and cursor tilt, the hero staying behind while the page slides over it, the pinned selected-work stage, the community rail driven by vertical scroll, and the device morph into a case study.

Pinning needs a viewport at least 1024 px wide and 600 px tall. Below that the same sections are plain lists and a swipeable rail. With `prefers-reduced-motion` there is no pinning, smooth scroll, marquee, count-up or custom cursor, and every reveal is a 200 ms fade.

The laptop and phone are CSS mockups. They take a screenshot each; there are no 3D models.
