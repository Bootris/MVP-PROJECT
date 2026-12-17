# Brief: Personal portfolio + "MVP Project" studio mark

> Attached: `brand/logos/*` (real project logos), `brand/mvp-project-mark.svg` and
> `brand/mvp-project-lockup.svg` (studio mark v1, already live in every project's footer).

## Who
Boris Bončić: Forward Deployed Engineer · Product Engineer, based in Niš, Serbia.
I take a product from zero to production on my own: discovery with the client, architecture,
backend, frontend, admin, CI/CD, deploy, then I keep iterating with real users. My work spans
civic tech, real-time data, AI-assisted tools and platforms that are reused across clients.
Everything independent ships under my studio label **MVP Project**.

## What to design
1. A **portfolio website** (desktop + mobile mockups): home, a case study page template, about, contact.
2. The **MVP Project mark**: refine the attached v1 into a final small, quiet, linked signature.
3. **Device mockups** for each project (laptop + phone) for the work section, using the attached logos.
4. All **copy in English and Serbian (Latin)**, with an EN | SR switch in the header.

## Visual direction: light editorial, futuristic precision, a touch of MVP orange
- Light, airy, editorial, like a premium product launch page crossed with an engineering spec sheet.
- Palette:
  - Background warm off-white `#F4F3EF`, surfaces `#FFFFFF`, ink near-black `#0B0B0F`, muted ink `#5B5B66`, hairlines `#E4E2DC`.
  - **Accent: MVP orange**, taken from the MVP Srbije brand: deep `#D85A30` for links, the CTA, active
    states and the live dot; soft `#F58B66` for highlights, hover glows, selection color and 3D rim light.
  - Orange is a **note, not a flood**: roughly 5–8% of any screen. One orange word in the hero headline,
    the CTA, small mono indices `[01]`, progress lines, the cursor. Never orange backgrounds on whole sections.
- Futuristic through precision, not neon: a hairline 12-column grid faintly visible, mono labels
  (`[01]`, `SYS.STATUS: LIVE`, coordinates `43.32°N 21.90°E`, build hashes, timestamps), crosshair
  corner marks on images, thin rules, tabular figures.
- Type: a wide or high-contrast display face for huge headlines (e.g. Clash Display / Unbounded / similar),
  a clean grotesk for body (Geist / Inter), a mono for meta (Geist Mono / JetBrains Mono).
  Headlines very large (clamp up to ~12vw) with tight tracking.
- 3D: realistic laptop + phone models in soft studio light with a warm orange rim light, showing each project's real UI.

## Motion: the core of the experience
Scrolling should feel smooth, weighted and choreographed, like the page is one continuous camera move.
- Smooth inertial scroll (Lenis-style), never scroll-jacking that fights the user.
- **Hero**: headline reveals line by line through masks; a 3D device floats and slowly turns with the cursor.
- **Selected work**: a pinned section; while the user scrolls, the 3D laptop rotates and its screen
  cross-fades from project to project, while the project title, logo, index `[01/05]` and tags swap on the left.
  A thin orange progress line fills along the side.
- **Horizontal rail** for community projects (vertical scroll drives horizontal movement).
- Section transitions: the next section slides up over the previous one (stacked cards, slight scale-down + dim of the one underneath).
- Numbers count up when in view; mono labels "type" in; hairline grid lines draw themselves.
- Magnetic buttons, a small custom cursor (orange dot) that turns into "VIEW →" over projects.
- Page transitions between home and case studies (shared-element: the project image expands into the case study hero).
- `prefers-reduced-motion`: everything becomes simple fades, no pinning, no 3D rotation.
- Performance budget: 60fps, lazy 3D, poster images as fallback on low-end phones.

Show the motion with annotated storyboard frames (scroll position 0% / 30% / 60% / 100% of each pinned section).

## Site map and copy

### Header
`MVP PROJECT` wordmark with the glyph (left) · Work · Community · About · Contact · `EN | SR` · orange CTA
**"Start a project" / "Pokrenimo projekat"**

### Hero
- Mono kicker: `FORWARD DEPLOYED ENGINEER — NIŠ, RS`
- EN headline: **"I turn messy real-world problems into products that *ship*."** (*ship* in orange)
- SR headline: **"Pretvaram stvarne, haotične probleme u proizvode koji *rade*."** (*rade* in orange)
- EN sub: "Zero-to-one product engineering: from the first call with the client to production, admin panel and the next iteration."
- SR sub: "Od prvog razgovora sa klijentom do produkcije, admin panela i sledeće iteracije: ceo proizvod, jedna osoba."
- Live status chip with an orange pulsing dot: `● Available for new projects` / `● Dostupan za nove projekte`

### Logo strip "Worked on" / "Radio sam na"
A quiet grayscale logo row that turns to full color on hover: MVP Srbije, Finansiranje Projekata,
IZBORI SRBIJA, Nadležan.rs, Nova Generacija, FK Železničar Niš, and **Zepter**.
**Zepter appears only as a logo: no description, no case study, no claims, no link.**

### Selected work (pinned 3D section)
Each project: index, logo, name, one-line pitch EN + SR, 3–4 tags, status chip, "Case study →".

1. **IZBORI SRBIJA** — Real-time election results platform (pilot: Niš). Independent and clearly unofficial.
   EN: "Live, verifiable election results, polling station by polling station."
   SR: "Rezultati izbora uživo, biračko mesto po biračko mesto, uz proveru."
   Tags: Real-time data · Verification workflow · React 19 · PostgreSQL · Laravel
2. **NADLEŽAN.RS** — "Ko je bre nadležan?!" Pick what's broken, drop a pin, a wheel of fortune spins and
   tells you which institution is responsible, with the legal basis and a confidence label.
   EN: "AI + a deterministic rule engine answer the question every citizen asks: who fixes this?"
   SR: "AI i pravila iz propisa odgovaraju na pitanje koje svako postavlja: ko je nadležan?"
   Tags: AI classification (Claude) · Geo / point-in-polygon · Rule engine · React · Inertia
3. **MVP SRBIJE** — Civic crowdfunding + volunteering platform with gamification.
   EN: "Community projects, volunteers and donors in one app, with points, leaderboards and QR check-in."
   SR: "Projekti zajednice, volonteri i donatori na jednom mestu: poeni, rang liste i QR prijava."
   Tags: Next.js · Laravel API · Gamification · Bayesian leaderboard · i18n
4. **FINANSIRANJE PROJEKATA** — Search engine for grants, subsidies and funding calls in the region.
   EN: "Crawlers collect every funding call overnight; people search, save and get notified."
   SR: "Crawleri svake noći skupljaju konkurse; korisnici pretražuju, čuvaju i dobijaju obaveštenja."
   Tags: Python crawlers (Playwright) · Next.js 16 · Laravel 12 · Docker CI/CD
5. **SITE-CORE** (no logo, draw a simple typographic tile) — My own reusable platform: one backend + admin, a new frontend per client.
   EN: "A white-label site engine: a new client site goes from brief to launch in days, not months."
   SR: "Moj white-label motor za sajtove: novi klijent od dogovora do lansiranja za nekoliko dana."
   Tags: Platform engineering · Multi-client · Filament admin · Roles & editorial workflow

### Community projects / Društveni projekti (horizontal rail)
Kicker: `TECH FOR THE COMMUNITY` / `TEHNOLOGIJA ZA ZAJEDNICU`
EN intro: "Not everything I build is for a client. Some of it is for the city."
SR intro: "Ne pravim sve za klijente. Deo pravim za grad."

- **Nova Generacija** (logo): bilingual site for a youth association from Niš: blog, campaigns, petitions, membership.
  SR: "Sajt udruženja mladih iz Niša: blog, kampanje, peticije i prijava za članstvo."
- **FK Železničar Niš** (logo): club site built around youth academy enrolment.
  SR: "Sajt kluba sa fokusom na upis dece u omladinsku školu."
- **Tereni Medijane** (**text card only, no logo**): a public map of sports fields in the Medijana
  municipality, where anyone can report a broken court by scanning a QR code on site, no registration.
  EN: "See a broken court? Scan the QR code on the fence and the municipality knows."
  SR: "Vidiš polomljen koš? Skeniraj QR kod na ogradi i opština zna."
- Short line under the rail linking the civic flagships: IZBORI SRBIJA, Nadležan.rs and MVP Srbije are also built for the public good.

### What I do / Šta radim (capabilities as 4 large cards)
- **Forward Deployed Engineering**: I sit with the client, find the real problem, ship a working version fast. / "Radim uz klijenta, nalazim pravi problem i brzo isporučujem radnu verziju."
- **Product & platform engineering**: multi-client platforms, admin panels, roles, editorial workflows.
- **Data & AI**: crawlers, real-time pipelines, AI classification with guardrails (AI never invents facts).
- **Ship & run**: CI/CD, Docker, zero-downtime deploys, backups, monitoring.

### Process / Proces (4 steps on a horizontal timeline that draws on scroll, orange line)
`01 Discover` → `02 Prototype (MVP)` → `03 Deploy` → `04 Iterate`
EN tagline: "Minimum viable, maximum real." SR: "Minimalno održivo, maksimalno stvarno."

### Numbers (count-up)
`[X] products in production` · `[X] years shipping` · `[X] users / votes / calls indexed` (placeholders, do not invent)

### Stack (mono, marquee)
Laravel · Go · Next.js · React · TypeScript · PostgreSQL · SQLite · Python · Docker · Filament · Tailwind · Claude API

### About / O meni
Portrait placeholder with crosshair frame. Short text: an engineer from Niš who builds tech for
communities as well as businesses: civic platforms, elections, grants, local clubs and associations.

### Contact / Kontakt
Huge headline **"Have a problem worth solving?" / "Imaš problem vredan rešavanja?"**, email, LinkedIn, GitHub,
simple form (name, email, short message), orange send button. No pricing, no payment.

### Footer
`MVP PROJECT` · © 2026 · Niš, Serbia · EN | SR · small live clock in local time (mono).

## Case study page template
Hero with the device mockup that expanded from the home page → mono spec sheet
(`ROLE: Solo · STACK: … · STATUS: Live · YEAR: …`) → Problem → What I built (3 key features with screenshots)
→ Architecture diagram (clean boxes and lines in the grid style, orange for the data flow) → Outcome (numbers)
→ Next project (big link, scroll to continue).

## The MVP Project mark (important)
v1 is attached and already live at the very bottom of every product's footer. Refine it, don't reinvent the idea.
- It must stay **almost invisible**: you only notice it if you look for it, but it should feel well made when you do.
- v1 glyph: three ascending rounded bars (iteration → MVP → product). Propose 2 refinements + keep v1 as option 3, recommend one.
- Lockup: `[glyph] Built by MVP Project` / `[glyph] Izrada: MVP Project`, 11–12px, ~50% opacity.
- Uses `currentColor`, so it inherits any site's footer color (light and dark footers). Orange only on the portfolio itself.
- Hover: full opacity, the glyph's steps rise one by one, a thin orange underline may draw in.
- Deliver: SVG glyph (16px and 24px), the full lockup, light/dark previews, and a mock of it in the footers of
  Nova Generacija (navy footer), Nadležan.rs (dark purple footer) and IZBORI SRBIJA (white footer).
- Link target: portfolio home with `?ref=<project-name>`.

## Deliverables
1. Home desktop (1440) + mobile (390), full length.
2. Case study template (desktop + mobile), filled with IZBORI SRBIJA.
3. Motion storyboard for hero, pinned work section, community rail, page transition.
4. Device mockups for the 5 main projects.
5. MVP Project mark: final + footer placements.
6. Mini design system: colors, type scale, spacing, grid, buttons, chips, mono labels, motion tokens (durations, easings).

## Don'ts
- No dark mode as default, no neon, no purple-blue gradient clichés, no stock "developer at laptop" photos.
- Orange is an accent, never a full-section background.
- No fake testimonials or invented metrics: keep placeholders where data is missing.
- Don't describe Zepter's work in any way; it's a logo only.
- No donations or payment UI.
