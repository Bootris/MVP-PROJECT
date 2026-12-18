import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import { notFound } from "next/navigation";
import { Cursor } from "@/components/motion/Cursor";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { dictionaries } from "@/content/dictionaries";
import { site } from "@/content/site";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { I18nProvider } from "@/i18n/I18nProvider";
import "../globals.css";

// All three families cover Š Č Ć Ž Đ (latin-ext).
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});
const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s · ${site.name}` },
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", "sr-Latn": "/sr", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: lang === "sr" ? "sr_RS" : "en_US",
      url: `/${lang}`,
    },
  };
}

export const viewport: Viewport = { themeColor: "#f4f3ef" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html
      lang={htmlLang[lang]}
      className={`${unbounded.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Marks the document before first paint so scroll-reveal start states
            only apply when JavaScript is there to finish them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }} />
        <I18nProvider initialLocale={lang}>
          <SmoothScroll>
            {children}
            <Cursor />
          </SmoothScroll>
        </I18nProvider>
      </body>
    </html>
  );
}
