import type { L } from "@/i18n/config";

/**
 * The six selected-work projects and their case studies.
 *
 * `null` means "not provided yet" and renders as a visible placeholder
 * ([STATUS], [X], a tinted screen with a label). Fill these in; do not
 * invent numbers. A case study with `draft: true` is kept out of search
 * engines until its copy is written.
 */

export type Shot = {
  /** Path under /public (e.g. "/screens/izbori-srbija-desktop.png"), or null for a labelled slot. */
  src: string | null;
  label: L;
};

export type DiagramNode = {
  id: string;
  title: string;
  sub: L;
  /** Position on the 1312 × 380 canvas; cards are 200 × 88. */
  x: number;
  y: number;
  accent?: boolean;
  dashed?: boolean;
};

export type DiagramEdge = { from: string; to: string; label?: L; accent?: boolean };

export type FlowStep = { title: L; sub: L; edge?: L | ""; accent?: boolean };

export type CaseStudy = {
  draft: boolean;
  /** Outlined chip next to the title, e.g. "Independent · Unofficial". */
  badge?: L;
  spec: { role: L; stack: string; year: string | null; domain: string | null };
  hero: Shot;
  problem: { lead: L; body: L } | null;
  features: { title: L; body: L; shot: Shot }[] | null;
  architecture: {
    caption: string;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
    /** Simplified top-to-bottom flow for small screens. */
    flow: FlowStep[];
    note: L;
  } | null;
  outcome: { value: number | null; label: L }[];
};

export type Project = {
  slug: string;
  /** Two-digit index: "01" … "06". */
  n: string;
  name: string;
  /** Name split over two lines for the case study title. */
  nameLines: string[];
  pitch: L;
  summary: L;
  tags: L<string[]>;
  /** Shown next to the live dot. `null` renders [STATUS]. */
  status: L | null;
  screen: Shot;
  phone: Shot;
  caseStudy: CaseStudy;
};

const solo: L = { en: "Solo", sr: "Solo" };

const genericOutcome = (): CaseStudy["outcome"] => [
  { value: null, label: { en: "[METRIC 01]", sr: "[METRIKA 01]" } },
  { value: null, label: { en: "[METRIC 02]", sr: "[METRIKA 02]" } },
  { value: null, label: { en: "[METRIC 03]", sr: "[METRIKA 03]" } },
];

export const projects: Project[] = [
  {
    slug: "mvp-srbije",
    n: "01",
    name: "MVP SRBIJE",
    nameLines: ["MVP", "SRBIJE"],
    pitch: {
      en: "Community projects, volunteers and donors in one app, with points, leaderboards and QR check-in.",
      sr: "Projekti zajednice, volonteri i donatori na jednom mestu: poeni, rang liste i QR prijava.",
    },
    summary: {
      en: "Civic crowdfunding and volunteering platform with gamification, completely free to use.",
      sr: "Platforma za građansko finansiranje i volontiranje sa gamifikacijom, potpuno besplatna za korišćenje.",
    },
    tags: {
      en: ["Next.js", "Laravel API", "Gamification", "Bayesian leaderboard · i18n"],
      sr: ["Next.js", "Laravel API", "Gamifikacija", "Bayes rang lista · i18n"],
    },
    status: { en: "app.mvpsrbije.com", sr: "app.mvpsrbije.com" },
    screen: { src: null, label: { en: "MVP SRBIJE · projects", sr: "MVP SRBIJE · projekti" } },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: true,
      spec: {
        role: solo,
        stack: "Next.js · Laravel API",
        year: null,
        domain: "app.mvpsrbije.com",
      },
      hero: { src: null, label: { en: "MVP SRBIJE · full screen", sr: "MVP SRBIJE · ceo ekran" } },
      problem: null,
      features: null,
      architecture: null,
      outcome: genericOutcome(),
    },
  },
  {
    slug: "izbori-srbija",
    n: "02",
    name: "IZBORI SRBIJA",
    nameLines: ["IZBORI", "SRBIJA"],
    pitch: {
      en: "Live, verifiable election results, polling station by polling station.",
      sr: "Rezultati izbora uživo, biračko mesto po biračko mesto, uz proveru.",
    },
    summary: {
      en: "Real-time election results platform, piloted in Niš. Independent and clearly unofficial.",
      sr: "Platforma za rezultate izbora u realnom vremenu, pilot u Nišu. Nezavisna i jasno nezvanična.",
    },
    tags: {
      en: ["Real-time data", "Verification", "React 19", "PostgreSQL · Laravel"],
      sr: ["Real-time podaci", "Provera", "React 19", "PostgreSQL · Laravel"],
    },
    status: { en: "Pilot · Niš", sr: "Pilot · Niš" },
    screen: {
      src: null,
      label: { en: "IZBORI SRBIJA · public results", sr: "IZBORI SRBIJA · javni rezultati" },
    },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: false,
      badge: { en: "Independent · Unofficial", sr: "Nezavisno · Nezvanično" },
      spec: {
        role: solo,
        stack: "Laravel · Filament · React 19 · PostgreSQL",
        year: "2026",
        domain: "izborisrbija.rs",
      },
      hero: {
        src: null,
        label: {
          en: "IZBORI SRBIJA · public results, full screen",
          sr: "IZBORI SRBIJA · javni rezultati, ceo ekran",
        },
      },
      problem: {
        lead: {
          en: "On election night, people see totals. They don't see their own polling station.",
          sr: "U izbornoj noći ljudi vide zbir. Ne vide svoje biračko mesto.",
        },
        body: {
          en: "Results arrive slowly and in aggregate, so a citizen or an observer can't check what was counted where they voted. IZBORI SRBIJA publishes every polling station as it reports, each number backed by the record it came from.",
          sr: "Rezultati stižu sporo i zbirno, pa građanin ili kontrolor ne može da proveri šta je izbrojano tamo gde je glasao. IZBORI SRBIJA objavljuje svako biračko mesto čim se javi, a svaki broj ima zapisnik iza sebe.",
        },
      },
      features: [
        {
          title: { en: "Polling-station observer app", sr: "Aplikacija za kontrolore" },
          body: {
            en: "Each observer has an account for one station: turnout snapshots, votes per list, a photo of the official record and problem reports.",
            sr: "Svaki kontrolor ima nalog za jedno biračko mesto: izlaznost u presecima, glasovi po listama, slika zapisnika i prijava problema.",
          },
          shot: {
            src: null,
            label: { en: "Observer entry · screenshot", sr: "Unos kontrolora · snimak ekrana" },
          },
        },
        {
          title: { en: "Verification workflow", sr: "Tok provere" },
          body: {
            en: "An observer can write only to their own station and read the rest. Numbers are checked against the record photo before they go public.",
            sr: "Kontrolor upisuje samo na svom biračkom mestu, ostala može da vidi. Brojevi se proveravaju prema slici zapisnika pre objave.",
          },
          shot: {
            src: null,
            label: { en: "Verification · screenshot", sr: "Provera · snimak ekrana" },
          },
        },
        {
          title: { en: "Live public results", sr: "Javni rezultati uživo" },
          body: {
            en: "Results by station, updating in real time, with a clear unofficial label. One engine for parliamentary, local and presidential elections.",
            sr: "Rezultati po biračkim mestima u realnom vremenu, sa jasnom oznakom da nisu zvanični. Jedan motor za parlamentarne, lokalne i predsedničke izbore.",
          },
          shot: {
            src: null,
            label: { en: "Public results · screenshot", sr: "Javni rezultati · snimak ekrana" },
          },
        },
      ],
      architecture: {
        caption: "DIAG.03 · IZBORI SRBIJA · DATA FLOW",
        nodes: [
          {
            id: "observer",
            title: "Observer app",
            sub: { en: "one station per account", sr: "jedno biračko mesto po nalogu" },
            x: 0,
            y: 96,
          },
          {
            id: "api",
            title: "Laravel API",
            sub: { en: "auth, station scope", sr: "autorizacija, opseg mesta" },
            x: 278,
            y: 96,
          },
          {
            id: "verify",
            title: "Verification",
            sub: { en: "izbori-queue worker", sr: "izbori-queue worker" },
            x: 556,
            y: 96,
          },
          {
            id: "db",
            title: "PostgreSQL",
            sub: { en: "stations, lists, records", sr: "mesta, liste, zapisnici" },
            x: 834,
            y: 96,
          },
          {
            id: "public",
            title: "Public results",
            sub: { en: "React 19, live", sr: "React 19, uživo" },
            x: 1112,
            y: 96,
            accent: true,
          },
          {
            id: "admin",
            title: "Filament admin",
            sub: { en: "/admin/elections", sr: "/admin/elections" },
            x: 278,
            y: 276,
          },
          {
            id: "ci",
            title: "GitHub Actions",
            sub: { en: "push to main, auto deploy", sr: "push na main, auto deploy" },
            x: 695,
            y: 276,
            dashed: true,
          },
          {
            id: "edge",
            title: "Cloudflare",
            sub: { en: "edge in front of the site", sr: "edge ispred sajta" },
            x: 1112,
            y: 276,
          },
        ],
        edges: [
          { from: "observer", to: "api", label: { en: "entry", sr: "unos" } },
          { from: "api", to: "verify" },
          { from: "verify", to: "db" },
          { from: "db", to: "public", label: { en: "read", sr: "čitanje" }, accent: true },
          { from: "admin", to: "api" },
          { from: "edge", to: "public" },
        ],
        flow: [
          {
            title: { en: "Observer app", sr: "Aplikacija za kontrolore" },
            sub: { en: "one polling station per account", sr: "jedno biračko mesto po nalogu" },
            edge: { en: "entry", sr: "unos" },
          },
          {
            title: { en: "Laravel API", sr: "Laravel API" },
            sub: {
              en: "auth, station scope · Filament admin",
              sr: "autorizacija, opseg biračkog mesta · Filament admin",
            },
            edge: "",
          },
          {
            title: { en: "Verification", sr: "Provera" },
            sub: { en: "izbori-queue worker", sr: "izbori-queue worker" },
            edge: { en: "verified", sr: "provereno" },
          },
          {
            title: { en: "PostgreSQL", sr: "PostgreSQL" },
            sub: { en: "stations, lists, records", sr: "biračka mesta, liste, zapisnici" },
            edge: { en: "read", sr: "čitanje" },
          },
          {
            title: { en: "Public results", sr: "Javni rezultati" },
            sub: {
              en: "React 19, live, behind Cloudflare",
              sr: "React 19, uživo, iza Cloudflare-a",
            },
            accent: true,
          },
        ],
        note: {
          en: "Deploy: GitHub Actions, every push to main goes to the server automatically.",
          sr: "Deploy: GitHub Actions, svaki push na main ide automatski na server.",
        },
      },
      outcome: [
        {
          value: null,
          label: { en: "Polling stations covered", sr: "Pokrivenih biračkih mesta" },
        },
        { value: null, label: { en: "Observers onboarded", sr: "Uključenih kontrolora" } },
        { value: null, label: { en: "Records verified", sr: "Proverenih zapisnika" } },
      ],
    },
  },
  {
    slug: "nadlezan-rs",
    n: "03",
    name: "NADLEŽAN.RS",
    nameLines: ["NADLEŽAN", ".RS"],
    pitch: {
      en: "AI plus a deterministic rule engine answer the question every citizen asks: who fixes this?",
      sr: "AI i pravila iz propisa odgovaraju na pitanje koje svako postavlja: ko je nadležan?",
    },
    summary: {
      en: "Pick what's broken, drop a pin, and a wheel of fortune tells you which institution is responsible, with the legal basis and a confidence label.",
      sr: "Izaberi šta ne radi, spusti čiodu, a točak sreće ti kaže koja je institucija nadležna, uz pravni osnov i oznaku pouzdanosti.",
    },
    tags: {
      en: ["Claude classification", "Point-in-polygon", "Rule engine", "React · Inertia"],
      sr: ["AI klasifikacija (Claude)", "Geo", "Rule engine", "React · Inertia"],
    },
    status: null,
    screen: { src: null, label: { en: "NADLEŽAN.RS · desktop", sr: "NADLEŽAN.RS · desktop" } },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: true,
      spec: { role: solo, stack: "React · Inertia · Claude API", year: null, domain: "nadlezan.rs" },
      hero: { src: null, label: { en: "NADLEŽAN.RS · full screen", sr: "NADLEŽAN.RS · ceo ekran" } },
      problem: null,
      features: null,
      architecture: null,
      outcome: genericOutcome(),
    },
  },
  {
    slug: "finansiranje-projekata",
    n: "04",
    name: "FINANSIRANJE PROJEKATA",
    nameLines: ["FINANSIRANJE", "PROJEKATA"],
    pitch: {
      en: "Crawlers collect every funding call overnight; people search, save and get notified.",
      sr: "Crawleri svake noći skupljaju konkurse; korisnici pretražuju, čuvaju i dobijaju obaveštenja.",
    },
    summary: {
      en: "Search engine for grants, subsidies and funding calls in the region.",
      sr: "Pretraživač grantova, subvencija i konkursa za finansiranje u regionu.",
    },
    tags: {
      en: ["Playwright crawlers", "Next.js 16", "Laravel 12", "Docker CI/CD"],
      sr: ["Python crawleri", "Next.js 16", "Laravel 12", "Docker CI/CD"],
    },
    status: null,
    screen: {
      src: null,
      label: { en: "FINANSIRANJE PROJEKATA · desktop", sr: "FINANSIRANJE PROJEKATA · desktop" },
    },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: true,
      spec: {
        role: solo,
        stack: "Python · Playwright · Next.js 16 · Laravel 12 · Docker",
        year: null,
        domain: null,
      },
      hero: {
        src: null,
        label: {
          en: "FINANSIRANJE PROJEKATA · full screen",
          sr: "FINANSIRANJE PROJEKATA · ceo ekran",
        },
      },
      problem: null,
      features: null,
      architecture: null,
      outcome: genericOutcome(),
    },
  },
  {
    slug: "wibbly-wobbly",
    n: "05",
    name: "WIBBLY WOBBLY",
    nameLines: ["WIBBLY", "WOBBLY"],
    pitch: {
      en: "Design your own shirt, hoodie or mug in the browser and order it in a few clicks.",
      sr: "Napravi svoj dizajn majice, duksa ili šolje u browseru i poruči u par klikova.",
    },
    summary: {
      en: "Web shop with an in-browser product builder and checkout, built on Bagisto.",
      sr: "Veb prodavnica sa product builderom u browseru i checkoutom, na Bagisto platformi.",
    },
    tags: {
      en: ["E-commerce", "Product builder", "Checkout", "Bagisto"],
      sr: ["E-commerce", "Product builder", "Checkout", "Bagisto"],
    },
    status: null,
    screen: { src: null, label: { en: "WIBBLY WOBBLY · desktop", sr: "WIBBLY WOBBLY · desktop" } },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: true,
      spec: { role: solo, stack: "Bagisto", year: null, domain: null },
      hero: {
        src: null,
        label: { en: "WIBBLY WOBBLY · full screen", sr: "WIBBLY WOBBLY · ceo ekran" },
      },
      problem: null,
      features: null,
      architecture: null,
      outcome: genericOutcome(),
    },
  },
  {
    slug: "site-core",
    n: "06",
    name: "SITE-CORE",
    nameLines: ["SITE-CORE"],
    pitch: {
      en: "A white-label site engine: a new client site goes from brief to launch in days, not months.",
      sr: "Moj white-label motor za sajtove: novi klijent od dogovora do lansiranja za nekoliko dana.",
    },
    summary: {
      en: "My own reusable platform: one backend and admin, a new frontend per client.",
      sr: "Moja platforma za višekratnu upotrebu: jedan backend i admin, novi frontend za svakog klijenta.",
    },
    tags: {
      en: ["Platform", "Multi-client", "Filament admin", "Editorial workflow"],
      sr: ["Platforma", "Više klijenata", "Filament admin", "Uloge"],
    },
    status: null,
    screen: { src: null, label: { en: "SITE-CORE · admin", sr: "SITE-CORE · admin" } },
    phone: { src: null, label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: true,
      spec: { role: solo, stack: "Filament", year: null, domain: null },
      hero: { src: null, label: { en: "SITE-CORE · admin, full screen", sr: "SITE-CORE · admin, ceo ekran" } },
      problem: null,
      features: null,
      architecture: null,
      outcome: genericOutcome(),
    },
  },
];

export const projectCount = String(projects.length).padStart(2, "0");

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
