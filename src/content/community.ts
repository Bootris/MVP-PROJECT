import type { L } from "@/i18n/config";

export type CommunityProject = {
  id: string;
  /** Letter index shown as [A], [B], [C]. */
  letter: string;
  name: string;
  kind: L;
  body: L;
  /** Path under /public. Without a logo the card renders as a text card. */
  logo?: { src: string; width: number; height: number };
  /** Mono keywords at the bottom of a text card. */
  keywords?: L<string[]>;
};

export const community: CommunityProject[] = [
  {
    id: "nova-generacija",
    letter: "A",
    name: "Nova Generacija",
    kind: { en: "Youth association", sr: "Udruženje mladih" },
    body: {
      en: "Bilingual site for a youth association: blog, campaigns, petitions and membership.",
      sr: "Dvojezični sajt omladinskog udruženja: blog, kampanje, peticije i članstvo.",
    },
    logo: { src: "/logos/nova-generacija.png", width: 323, height: 264 },
  },
  {
    id: "fk-zeleznicar-nis",
    letter: "B",
    name: "FK Železničar Niš",
    kind: { en: "Football club", sr: "Fudbalski klub" },
    body: {
      en: "Football club site built around youth academy enrolment.",
      sr: "Sajt fudbalskog kluba usmeren na upis u omladinsku školu fudbala.",
    },
    logo: { src: "/logos/fk-zeleznicar-nis.png", width: 180, height: 180 },
  },
  {
    id: "tereni-medijane",
    letter: "C",
    name: "Tereni Medijane",
    kind: { en: "Municipality of Medijana", sr: "Opština Medijana" },
    body: {
      en: "Public map plus QR reporting of broken sports fields in the municipality.",
      sr: "Javna mapa i QR prijava oštećenih sportskih terena u opštini.",
    },
    keywords: { en: ["Map", "QR report", "Site-core"], sr: ["Mapa", "QR prijava", "Site-core"] },
  },
];
