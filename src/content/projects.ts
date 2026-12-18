import type { L } from "@/i18n/config";

/**
 * The four selected-work projects and their case studies. Every fact
 * here was checked against the project's own repository.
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
  /** `display` is shown as written (no count-up), for "1st", "1,6M" and the like. */
  outcome: { value: number | null; display?: L; suffix?: string; label: L }[];
};

export type Project = {
  slug: string;
  /** Two-digit index: "01" … "04". */
  n: string;
  name: string;
  /** Name split over two lines for the case study title. */
  nameLines: string[];
  pitch: L;
  summary: L;
  tags: L<string[]>;
  /** Shown next to the live dot. `null` renders [STATUS]. */
  status: L | null;
  /** Project logo under /public, shown in the work panel. */
  logo?: { src: string; width: number; height: number };
  screen: Shot;
  phone: Shot;
  caseStudy: CaseStudy;
};

const solo: L = { en: "Solo, from idea to production", sr: "Sam, od ideje do produkcije" };

const shot = (en: string, sr: string): Shot => ({ src: null, label: { en, sr } });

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
      en: "Civic crowdfunding and volunteering platform with gamification, free to use.",
      sr: "Platforma za građansko finansiranje i volontiranje sa gamifikacijom, besplatna za korišćenje.",
    },
    tags: {
      en: ["Next.js", "Laravel API", "Gamification", "QR check-in · i18n"],
      sr: ["Next.js", "Laravel API", "Gamifikacija", "QR prijava · i18n"],
    },
    status: { en: "In production", sr: "U produkciji" },
    logo: { src: "/logos/mvp-srbije.svg", width: 609, height: 700 },
    screen: { src: "/screens/mvp-srbije-desktop.jpg", label: { en: "MVP SRBIJE · projects", sr: "MVP SRBIJE · projekti" } },
    phone: { src: "/screens/mvp-srbije-phone.jpg", label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: false,
      spec: {
        role: solo,
        stack: "Next.js · Laravel API",
        year: "2025",
        domain: "app.mvpsrbije.com",
      },
      hero: { src: "/screens/mvp-srbije-hero.jpg", label: { en: "MVP SRBIJE · full screen", sr: "MVP SRBIJE · ceo ekran" } },
      problem: {
        lead: {
          en: "Local initiatives have nowhere to gather people, and people have no reason to come back.",
          sr: "Lokalne akcije nemaju gde da okupe ljude, a ljudi nemaju razlog da se vrate.",
        },
        body: {
          en: "Associations and initiatives look for volunteers and donors through messages, groups and social media. After an action nothing remains: nobody knows who showed up and nobody has a reason to return. MVP Srbije puts it all in one place and turns every activity into points.",
          sr: "Udruženja i inicijative traže volontere i donatore preko poruka, grupa i društvenih mreža. Posle akcije ne ostaje ništa: niko ne zna ko je došao i niko nema razlog da dođe opet. MVP Srbije sve to stavlja na jedno mesto i svaku aktivnost pretvara u poene.",
        },
      },
      features: [
        {
          title: { en: "QR check-in", sr: "QR potvrda dolaska" },
          body: {
            en: "A volunteer scans the QR code at the action and gets points on the spot. The code works only for volunteers signed up for that action, once per person, and the leader cannot scan their own. No more paper lists.",
            sr: "Volonter na akciji skenira QR kod i odmah dobija poene. Kod važi samo za volontere prijavljene na tu akciju, jednom po osobi, a vođa akcije ne može da skenira sopstveni. Organizator više ne vodi spiskove na papiru.",
          },
          shot: shot("QR check-in · screenshot", "QR potvrda · snimak ekrana"),
        },
        {
          title: { en: "Points and leaderboard", sr: "Poeni i rang lista" },
          body: {
            en: "Check-ins, donations, leading an action and referrals earn points, and ratings from other volunteers add or take some away. The leaderboard runs by month, year and city, with an MVP of the month and year and a Hall of Fame.",
            sr: "Poene donose dolazak, donacije, vođenje akcije i preporuke, a ocene drugih volontera dodaju ili oduzimaju poene. Rang lista ide po mesecu, godini i gradu, uz MVP meseca i godine i Hall of Fame.",
          },
          shot: shot("Leaderboard · screenshot", "Rang lista · snimak ekrana"),
        },
        {
          title: { en: "Instagram integration", sr: "Instagram integracija" },
          body: {
            en: "Comment “MVP” under an action's post and a bot sends a DM. Reply “DOLAZIM” and you get an account, a place on the action and a login link. The bonus points arrive only when you scan the QR code at the action, so comments can't be farmed.",
            sr: "Ko ostavi komentar „MVP” ispod objave akcije, bot mu pošalje poruku. Odgovor „DOLAZIM” otvara nalog, prijavljuje ga na akciju i šalje link za prijavu. Bonus poeni stižu tek kad skenira QR na akciji, pa komentari ne mogu da se farmuju.",
          },
          shot: shot("Instagram sign-up · screenshot", "Prijava preko Instagrama · snimak ekrana"),
        },
      ],
      architecture: {
        caption: "DIAG.01 · MVP SRBIJE · DATA FLOW",
        nodes: [
          { id: "app", title: "Next.js app", sub: { en: "web, SR / EN", sr: "web, SR / EN" }, x: 0, y: 96 },
          { id: "api", title: "Laravel API", sub: { en: "accounts, actions", sr: "nalozi, akcije" }, x: 278, y: 96 },
          { id: "points", title: "Points", sub: { en: "check-in, donations, ratings", sr: "dolazak, donacije, ocene" }, x: 556, y: 96 },
          { id: "board", title: "Leaderboard", sub: { en: "month, year, city", sr: "mesec, godina, grad" }, x: 834, y: 96 },
          {
            id: "mvp",
            title: "MVP titles",
            sub: { en: "of the month, Hall of Fame", sr: "MVP meseca, Hall of Fame" },
            x: 1112,
            y: 96,
            accent: true,
          },
          { id: "ig", title: "Instagram bot", sub: { en: "comment “MVP”, DM", sr: "komentar „MVP”, DM" }, x: 278, y: 276 },
          { id: "qr", title: "QR at the action", sub: { en: "signed-up volunteers only", sr: "samo prijavljeni volonteri" }, x: 556, y: 276 },
          {
            id: "ci",
            title: "GitHub Actions",
            sub: { en: "CI and deploy", sr: "CI i deploy" },
            x: 1112,
            y: 276,
            dashed: true,
          },
        ],
        edges: [
          { from: "app", to: "api" },
          { from: "api", to: "points" },
          { from: "points", to: "board" },
          { from: "board", to: "mvp", accent: true },
          { from: "ig", to: "api", label: { en: "account", sr: "nalog" } },
          { from: "qr", to: "points", label: { en: "scan", sr: "sken" } },
        ],
        flow: [
          {
            title: { en: "Next.js app", sr: "Next.js aplikacija" },
            sub: { en: "web, SR / EN", sr: "web, SR / EN" },
          },
          {
            title: { en: "Laravel API", sr: "Laravel API" },
            sub: {
              en: "accounts, actions · Instagram bot opens accounts",
              sr: "nalozi, akcije · Instagram bot otvara naloge",
            },
          },
          {
            title: { en: "QR at the action", sr: "QR na akciji" },
            sub: { en: "check-in → points", sr: "dolazak → poeni" },
            edge: { en: "points", sr: "poeni" },
          },
          {
            title: { en: "Leaderboard", sr: "Rang lista" },
            sub: { en: "month, year, city", sr: "mesec, godina, grad" },
          },
          {
            title: { en: "MVP titles", sr: "MVP titule" },
            sub: { en: "of the month and year, Hall of Fame", sr: "meseca i godine, Hall of Fame" },
            accent: true,
          },
        ],
        note: {
          en: "Donations go by IPS QR bank transfer and the platform takes no cut of them.",
          sr: "Donacije idu uplatom preko IPS QR koda, a platforma od njih ne uzima proviziju.",
        },
      },
      outcome: [
        {
          value: null,
          display: { en: "1st", sr: "1." },
          label: { en: "Place in a competition, January 2025", sr: "Mesto na takmičenju, januar 2025" },
        },
        { value: 0, suffix: "%", label: { en: "Platform cut of donations", sr: "Provizije na donacije" } },
        { value: 2, label: { en: "Languages (SR / EN)", sr: "Jezika (SR / EN)" } },
      ],
    },
  },
  {
    slug: "izbori-srbija",
    n: "02",
    name: "IZBORI SRBIJA",
    nameLines: ["IZBORI", "SRBIJA"],
    pitch: {
      en: "Live, verified election results, polling station by polling station.",
      sr: "Rezultati izbora uživo, biračko mesto po biračko mesto, uz overu svakog zapisnika.",
    },
    summary: {
      en: "Real-time election results platform, piloted in Niš. Independent and clearly unofficial.",
      sr: "Platforma za rezultate izbora u realnom vremenu, pilot u Nišu. Nezavisna i jasno nezvanična.",
    },
    tags: {
      en: ["Real-time data", "Verification", "React 19", "PostgreSQL · Laravel"],
      sr: ["Real-time podaci", "Overa", "React 19", "PostgreSQL · Laravel"],
    },
    status: { en: "Pilot · Niš", sr: "Pilot · Niš" },
    logo: { src: "/logos/izbori-srbija.svg", width: 44, height: 44 },
    screen: {
      src: "/screens/izbori-srbija-desktop.jpg",
      label: { en: "IZBORI SRBIJA · public results", sr: "IZBORI SRBIJA · javni rezultati" },
    },
    phone: { src: "/screens/izbori-srbija-phone.jpg", label: { en: "phone", sr: "telefon" } },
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
        src: "/screens/izbori-srbija-hero.jpg",
        label: {
          en: "IZBORI SRBIJA · public results, full screen",
          sr: "IZBORI SRBIJA · javni rezultati, ceo ekran",
        },
      },
      problem: {
        lead: {
          en: "Results by polling station arrive late and nobody can verify them.",
          sr: "Rezultati po biračkim mestima stižu sporo i niko ne može da ih proveri.",
        },
        body: {
          en: "Official results are published in aggregate and with a delay. Observers at polling stations hold the records but have no way to publish them quickly and verifiably. Izbori Srbija is an independent, clearly unofficial platform modelled on the Hungarian results system.",
          sr: "Zvanični rezultati izlaze zbirno i sa zakašnjenjem. Kontrolori na biračkim mestima imaju zapisnike, ali nemaju gde da ih brzo objave tako da svako može da ih proveri. Izbori Srbija je nezavisna i jasno nezvanična platforma, napravljena po uzoru na mađarski sistem za objavu rezultata.",
        },
      },
      features: [
        {
          title: { en: "Observer account tied to a polling station", sr: "Nalog kontrolora vezan za biračko mesto" },
          body: {
            en: "An observer enters turnout and votes only for the stations assigned to them, one account per station in the pilot, and can read the rest of their municipality. Control sums check the record while it is typed.",
            sr: "Kontrolor unosi izlaznost i glasove samo za biračka mesta koja su mu dodeljena (u pilotu jedan nalog po mestu), a ostatak svoje opštine može da vidi. Kontrolne sume proveravaju zapisnik već pri unosu.",
          },
          shot: shot("Observer entry · screenshot", "Unos kontrolora · snimak ekrana"),
        },
        {
          title: { en: "Verified before it counts", sr: "Overa pre objave" },
          body: {
            en: "Each entry can carry a scan of the official record, hourly turnout and issue reports. A verifier checks every record, and only verified records count. The scan stays private to the admins and every edit is logged.",
            sr: "Uz unos idu sken zapisnika, izlaznost po satima i prijave problema. Verifikator overava svaki zapisnik i u rezultate ulaze samo overeni. Sken ostaje privatan, samo za administratore, a svaka izmena se beleži.",
          },
          shot: shot("Verification · screenshot", "Overa · snimak ekrana"),
        },
        {
          title: { en: "Live public view", sr: "Javni prikaz uživo" },
          body: {
            en: "Seat distribution (D'Hondt), turnout and results by list update as records are verified. One engine handles parliamentary, provincial, local and presidential elections, managed from a Filament admin.",
            sr: "Raspodela mandata (D'Hondt), izlaznost i rezultati po listama osvežavaju se kako se zapisnici overavaju. Isti motor radi za parlamentarne, pokrajinske, lokalne i predsedničke izbore, a izborima se upravlja iz Filament admina.",
          },
          shot: {
            src: "/screens/izbori-srbija-results.jpg",
            label: { en: "Public results · screenshot", sr: "Javni rezultati · snimak ekrana" },
          },
        },
      ],
      architecture: {
        caption: "DIAG.02 · IZBORI SRBIJA · DATA FLOW",
        nodes: [
          {
            id: "observer",
            title: "Observer entry",
            sub: { en: "votes, record scan", sr: "glasovi, sken zapisnika" },
            x: 0,
            y: 96,
          },
          {
            id: "db",
            title: "PostgreSQL",
            sub: { en: "stations, lists, records", sr: "mesta, liste, zapisnici" },
            x: 278,
            y: 96,
          },
          {
            id: "verify",
            title: "Verification",
            sub: { en: "only verified records count", sr: "broje se samo overeni" },
            x: 556,
            y: 96,
          },
          {
            id: "publish",
            title: "Publisher",
            sub: { en: "izbori-queue, every 2 min", sr: "izbori-queue, na 2 min" },
            x: 834,
            y: 96,
          },
          {
            id: "json",
            title: "Static JSON",
            sub: { en: "versioned, SHA-256 chain", sr: "verzije, SHA-256 lanac" },
            x: 1112,
            y: 96,
          },
          {
            id: "admin",
            title: "Filament admin",
            sub: { en: "elections, lists, deadlines", sr: "izbori, liste, rokovi" },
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
            id: "public",
            title: "Public results",
            sub: { en: "React 19, live", sr: "React 19, uživo" },
            x: 1112,
            y: 276,
            accent: true,
          },
        ],
        edges: [
          { from: "observer", to: "db", label: { en: "entry", sr: "unos" } },
          { from: "db", to: "verify" },
          { from: "verify", to: "publish", label: { en: "verified", sr: "overeno" } },
          { from: "publish", to: "json" },
          { from: "admin", to: "db" },
          { from: "json", to: "public", label: { en: "read", sr: "čitanje" }, accent: true },
        ],
        flow: [
          {
            title: { en: "Observer entry", sr: "Unos kontrolora" },
            sub: { en: "one polling station per account", sr: "jedno biračko mesto po nalogu" },
            edge: { en: "entry", sr: "unos" },
          },
          {
            title: { en: "PostgreSQL", sr: "PostgreSQL" },
            sub: {
              en: "stations, lists, records · Filament admin",
              sr: "biračka mesta, liste, zapisnici · Filament admin",
            },
            edge: "",
          },
          {
            title: { en: "Verification", sr: "Overa" },
            sub: { en: "only verified records count", sr: "broje se samo overeni zapisnici" },
            edge: { en: "verified", sr: "overeno" },
          },
          {
            title: { en: "Publisher", sr: "Objava" },
            sub: { en: "static JSON, every 2 minutes", sr: "statički JSON, na 2 minuta" },
            edge: { en: "read", sr: "čitanje" },
          },
          {
            title: { en: "Public results", sr: "Javni rezultati" },
            sub: { en: "React 19, live", sr: "React 19, uživo" },
            accent: true,
          },
        ],
        note: {
          en: "The public site reads only static files, so it stays up even if the backend goes down. Deploy: GitHub Actions, every push to main.",
          sr: "Javni sajt čita samo statičke fajlove, pa radi i kad backend padne. Deploy: GitHub Actions, na svaki push na main.",
        },
      },
      outcome: [
        { value: 197, label: { en: "Polling stations in the pilot", sr: "Biračkih mesta u pilotu" } },
        { value: 4, label: { en: "Election types, one engine", sr: "Vrste izbora, jedan motor" } },
        { value: 2416, label: { en: "Candidates from 18 lists", sr: "Kandidata sa 18 lista" } },
      ],
    },
  },
  {
    slug: "nadlezan-rs",
    n: "03",
    name: "NADLEŽAN.RS",
    nameLines: ["NADLEŽAN", ".RS"],
    pitch: {
      en: "Rules written from the regulations answer the question every citizen asks: who fixes this?",
      sr: "Pravila iz propisa odgovaraju na pitanje koje svako postavlja: ko je nadležan?",
    },
    summary: {
      en: "Pick what's broken, drop a pin, and a wheel of fortune tells you which institution is responsible, with the legal basis and a confidence label.",
      sr: "Izaberi šta ne radi, spusti čiodu, a točak sreće ti kaže koja je institucija nadležna, uz pravni osnov i oznaku pouzdanosti.",
    },
    tags: {
      en: ["Rule engine", "Point-in-polygon", "Claude classification", "React · Inertia"],
      sr: ["Rule engine", "Geo", "AI klasifikacija (Claude)", "React · Inertia"],
    },
    status: { en: "Pilot · Niš", sr: "Pilot · Niš" },
    logo: { src: "/logos/nadlezan-wordmark.svg", width: 420, height: 96 },
    screen: { src: "/screens/nadlezan-rs-desktop.jpg", label: { en: "NADLEŽAN.RS · desktop", sr: "NADLEŽAN.RS · desktop" } },
    phone: { src: "/screens/nadlezan-rs-phone.jpg", label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: false,
      spec: {
        role: solo,
        stack: "Laravel · Filament · React · Inertia · Claude API",
        year: "2026",
        domain: "nadlezan.rs",
      },
      hero: { src: "/screens/nadlezan-rs-hero.jpg", label: { en: "NADLEŽAN.RS · full screen", sr: "NADLEŽAN.RS · ceo ekran" } },
      problem: {
        lead: {
          en: "When something in the city breaks, nobody knows whom to call.",
          sr: "Kad nešto u gradu ne radi, niko ne zna koga da zove.",
        },
        body: {
          en: "A pothole, a broken street light or a damaged sports field each belong to a different institution. Citizens call the wrong office and reports get lost between them. Nadležan.rs uses the regulations to say which institution is responsible and why.",
          sr: "Rupa na putu, ugašena ulična svetiljka ili oštećen teren pripadaju različitim institucijama. Građani zovu pogrešne službe, a prijave se gube između njih. Nadležan.rs na osnovu propisa kaže koja institucija je odgovorna i zašto.",
        },
      },
      features: [
        {
          title: { en: "Three steps to an answer", sr: "Odgovor u tri koraka" },
          body: {
            en: "Pick what is broken, drop a pin on the map and spin the wheel. It lands on the institution the rules picked. No account, no searching through institution websites.",
            sr: "Izabereš šta ne radi, spustiš čiodu na mapu i zavrtiš točak. Točak staje na instituciju koju su odredila pravila. Bez naloga i bez traženja po sajtovima institucija.",
          },
          shot: shot("Wheel · screenshot", "Točak · snimak ekrana"),
        },
        {
          title: { en: "Rules decide, not the AI", sr: "Odlučuju pravila, ne AI" },
          body: {
            en: "Responsibility comes from rules written from the city's regulations. Claude steps in only when you describe or photograph the problem: it sorts it into one of 15 types, and when two rules tie it can only choose between them. It cannot name an institution the rules don't have.",
            sr: "Nadležnost određuju pravila napisana iz propisa Grada Niša. Claude uskače samo kad problem opišeš rečima ili slikaš: razvrsta ga u jednu od 15 vrsta, a kad dva pravila važe podjednako, bira samo između njih. Ne može da izmisli instituciju koje nema u pravilima.",
          },
          shot: shot("Describe or photograph · screenshot", "Opiši ili slikaj · snimak ekrana"),
        },
        {
          title: { en: "Legal basis and confidence", sr: "Pravni osnov i pouzdanost" },
          body: {
            en: "Each answer shows the regulation with the article and a quote, a label (confirmed by regulation or unverified) and a certainty that never reaches 100%. Where the legal basis is not settled yet, the answer says so instead of inventing one.",
            sr: "Uz odgovor stoji propis sa članom i citatom, oznaka (potvrđeno propisom ili neprovereno) i procenat sigurnosti koji nikad nije 100%. Gde pravni osnov još nije utvrđen, to piše, umesto da se izmisli.",
          },
          shot: shot("Answer card · screenshot", "Kartica odgovora · snimak ekrana"),
        },
      ],
      architecture: {
        caption: "DIAG.03 · NADLEŽAN.RS · DATA FLOW",
        nodes: [
          { id: "user", title: "Citizen", sub: { en: "problem type, map pin", sr: "vrsta problema, čioda" }, x: 0, y: 96 },
          {
            id: "geo",
            title: "Location",
            sub: { en: "point-in-polygon, 5 districts", sr: "point-in-polygon, 5 opština" },
            x: 278,
            y: 96,
          },
          {
            id: "rules",
            title: "Rule engine",
            sub: { en: "21 rules, 12 regulations", sr: "21 pravilo, 12 propisa" },
            x: 556,
            y: 96,
          },
          {
            id: "answer",
            title: "Answer",
            sub: { en: "legal basis, confidence", sr: "pravni osnov, pouzdanost" },
            x: 834,
            y: 96,
          },
          {
            id: "wheel",
            title: "Wheel",
            sub: { en: "lands on the answer", sr: "staje na odgovor" },
            x: 1112,
            y: 96,
            accent: true,
          },
          {
            id: "ai",
            title: "Claude API",
            sub: { en: "text or photo → type", sr: "tekst ili slika → vrsta" },
            x: 0,
            y: 276,
            dashed: true,
          },
          {
            id: "admin",
            title: "Filament admin",
            sub: { en: "rules, regulations, reports", sr: "pravila, propisi, prijave" },
            x: 556,
            y: 276,
          },
        ],
        edges: [
          { from: "user", to: "geo" },
          { from: "geo", to: "rules", label: { en: "zone", sr: "zona" } },
          { from: "rules", to: "answer" },
          { from: "answer", to: "wheel", accent: true },
          { from: "user", to: "ai", label: { en: "optional", sr: "opciono" } },
          { from: "admin", to: "rules" },
        ],
        flow: [
          {
            title: { en: "Citizen", sr: "Građanin" },
            sub: {
              en: "problem type from the grid, or text / photo via Claude",
              sr: "vrsta iz mreže ikonica, ili tekst / slika preko Claude-a",
            },
          },
          {
            title: { en: "Location", sr: "Lokacija" },
            sub: { en: "pin → city district (point-in-polygon)", sr: "čioda → gradska opština (point-in-polygon)" },
          },
          {
            title: { en: "Rule engine", sr: "Rule engine" },
            sub: { en: "rules from regulations · Filament admin", sr: "pravila iz propisa · Filament admin" },
          },
          {
            title: { en: "Answer", sr: "Odgovor" },
            sub: {
              en: "institution, legal basis, confidence label",
              sr: "institucija, pravni osnov, oznaka pouzdanosti",
            },
            accent: true,
          },
        ],
        note: {
          en: "With a problem picked from the grid, no AI is called at all.",
          sr: "Kad se problem izabere iz mreže ikonica, AI se uopšte ne poziva.",
        },
      },
      outcome: [
        { value: 17, label: { en: "Institutions in the Niš database", sr: "Institucija u bazi za Niš" } },
        { value: 21, label: { en: "Rules from 12 city regulations", sr: "Pravilo iz 12 gradskih propisa" } },
        { value: 3, label: { en: "Steps to an answer", sr: "Koraka do odgovora" } },
      ],
    },
  },
  {
    slug: "finansiranje-projekata",
    n: "04",
    name: "FINANSIRANJE PROJEKATA",
    nameLines: ["FINANSIRANJE", "PROJEKATA"],
    pitch: {
      en: "Crawlers collect funding calls every night; people search, save and get notified.",
      sr: "Crawleri svake noći skupljaju konkurse; korisnici pretražuju, čuvaju i dobijaju obaveštenja.",
    },
    summary: {
      en: "Search engine for grants, subsidies, EU funds and credit lines open to applicants from Serbia.",
      sr: "Pretraživač grantova, subvencija, EU fondova i kreditnih linija za podnosioce iz Srbije.",
    },
    tags: {
      en: ["Python crawlers", "Next.js 16", "Laravel 12", "Docker CI/CD"],
      sr: ["Python crawleri", "Next.js 16", "Laravel 12", "Docker CI/CD"],
    },
    status: { en: "Launching", sr: "Lansiranje" },
    logo: { src: "/logos/finansiranje-projekata.svg", width: 512, height: 518 },
    screen: {
      src: "/screens/finansiranje-projekata-desktop.jpg",
      label: { en: "FINANSIRANJE PROJEKATA · desktop", sr: "FINANSIRANJE PROJEKATA · desktop" },
    },
    phone: { src: "/screens/finansiranje-projekata-phone.jpg", label: { en: "phone", sr: "telefon" } },
    caseStudy: {
      draft: false,
      spec: {
        role: { en: "Product, architecture and development", sr: "Proizvod, arhitektura i razvoj" },
        stack: "Python · Playwright · Next.js 16 · Laravel 12 · Docker",
        year: "2025",
        domain: "finansiranjeprojekata.rs",
      },
      hero: {
        src: "/screens/finansiranje-projekata-hero.jpg",
        label: {
          en: "FINANSIRANJE PROJEKATA · full screen",
          sr: "FINANSIRANJE PROJEKATA · ceo ekran",
        },
      },
      problem: {
        lead: {
          en: "Funding calls are scattered across dozens of websites, and half of them have already closed.",
          sr: "Konkursi su razbacani po desetinama sajtova, a polovina je već istekla.",
        },
        body: {
          en: "Companies and associations in Serbia search ministry, municipality and fund websites for EU funds, grants, subsidies and credit lines. Deadlines get missed and old calls look active. Finansiranje projekata gathers everything in one place and shows only calls that are still open.",
          sr: "Firme i udruženja u Srbiji traže EU fondove, grantove, subvencije i kreditne linije po sajtovima ministarstava, opština i fondova. Rokovi se propuštaju, a stari konkursi stoje kao da su aktivni. Finansiranje projekata skuplja sve na jedno mesto i prikazuje samo ono na šta još može da se konkuriše.",
        },
      },
      features: [
        {
          title: { en: "Crawlers every night", sr: "Crawleri svake noći" },
          body: {
            en: "Python crawlers visit 29 sources every night, from ministries and EU programmes to city pages, and bring new calls in as drafts. Administrators review and publish them.",
            sr: "Python crawleri svake noći obilaze 29 izvora, od ministarstava i EU programa do sajtova gradova, i donose nove konkurse kao nacrte. Administratori ih pregledaju i objave.",
          },
          shot: shot("Crawler fleet · screenshot", "Crawleri · snimak ekrana"),
        },
        {
          title: { en: "Only open calls", sr: "Samo aktivni konkursi" },
          body: {
            en: "When the deadline passes, the call closes overnight and drops out of search. Nobody wastes time on something that is already shut.",
            sr: "Kad rok prođe, konkurs se preko noći zatvara i nestaje iz pretrage. Korisnik ne gubi vreme na nešto što je zatvoreno.",
          },
          shot: shot("Search · screenshot", "Pretraga · snimak ekrana"),
        },
        {
          title: { en: "Saved calls, alerts and plans", sr: "Čuvanje, obaveštenja i paketi" },
          body: {
            en: "Users save calls and get in-app alerts about new ones in the areas they follow. Basic is free; Gold and Premium are paid with an IPS QR code, no card needed.",
            sr: "Korisnik čuva konkurse i u aplikaciji dobija obaveštenja o novim iz oblasti koje prati. Basic paket je besplatan, a Gold i Premium se plaćaju preko IPS QR koda, bez kartice.",
          },
          shot: shot("Plans · screenshot", "Paketi · snimak ekrana"),
        },
      ],
      architecture: {
        caption: "DIAG.04 · FINANSIRANJE PROJEKATA · DATA FLOW",
        nodes: [
          {
            id: "crawlers",
            title: "Python crawlers",
            sub: { en: "Playwright, 29 sources", sr: "Playwright, 29 izvora" },
            x: 0,
            y: 96,
          },
          { id: "api", title: "Laravel 12 API", sub: { en: "calls as drafts", sr: "konkursi kao nacrti" }, x: 278, y: 96 },
          { id: "review", title: "Admin review", sub: { en: "check and publish", sr: "pregled i objava" }, x: 556, y: 96 },
          { id: "open", title: "Open calls", sub: { en: "expired close at 00:01", sr: "istekli se zatvaraju u 00:01" }, x: 834, y: 96 },
          {
            id: "fe",
            title: "Next.js 16",
            sub: { en: "search, saves, alerts", sr: "pretraga, čuvanje" },
            x: 1112,
            y: 96,
            accent: true,
          },
          { id: "cron", title: "Nightly run", sub: { en: "02:00, every source", sr: "02:00, svi izvori" }, x: 0, y: 276 },
          {
            id: "ci",
            title: "Docker + CI/CD",
            sub: { en: "GitHub Actions → server", sr: "GitHub Actions → server" },
            x: 556,
            y: 276,
            dashed: true,
          },
          { id: "ips", title: "IPS QR", sub: { en: "Gold · Premium", sr: "Gold · Premium" }, x: 1112, y: 276 },
        ],
        edges: [
          { from: "crawlers", to: "api", label: { en: "new calls", sr: "novi" } },
          { from: "api", to: "review" },
          { from: "review", to: "open", label: { en: "publish", sr: "objava" } },
          { from: "open", to: "fe", accent: true },
          { from: "cron", to: "crawlers" },
          { from: "fe", to: "ips", label: { en: "plan", sr: "paket" } },
        ],
        flow: [
          {
            title: { en: "Python crawlers", sr: "Python crawleri" },
            sub: { en: "every night at 02:00, 29 sources", sr: "svake noći u 02:00, 29 izvora" },
            edge: { en: "new calls", sr: "novi konkursi" },
          },
          {
            title: { en: "Laravel 12 API", sr: "Laravel 12 API" },
            sub: { en: "calls as drafts", sr: "konkursi kao nacrti" },
          },
          {
            title: { en: "Admin review", sr: "Pregled administratora" },
            sub: { en: "check and publish", sr: "pregled i objava" },
            edge: { en: "published", sr: "objavljeno" },
          },
          {
            title: { en: "Next.js 16", sr: "Next.js 16" },
            sub: {
              en: "open calls only: search, saves, alerts",
              sr: "samo aktivni konkursi: pretraga, čuvanje, obaveštenja",
            },
            accent: true,
          },
        ],
        note: {
          en: "Deploy: Docker images built by GitHub Actions, with a database backup before every migration.",
          sr: "Deploy: Docker slike iz GitHub Actions, uz backup baze pre svake migracije.",
        },
      },
      outcome: [
        { value: 29, label: { en: "Sources crawled every night", sr: "Izvora koje crawleri obilaze svake noći" } },
        { value: 0, label: { en: "Expired calls in search", sr: "Isteklih konkursa u pretrazi" } },
        { value: 3, label: { en: "Plans, paid by IPS QR", sr: "Paketa, plaćanje preko IPS QR" } },
      ],
    },
  },
];

export const projectCount = String(projects.length).padStart(2, "0");

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
