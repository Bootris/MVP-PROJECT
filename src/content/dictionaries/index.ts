import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "./en";
import { sr } from "./sr";

export const dictionaries: Record<Locale, Dictionary> = { en, sr };
export type { Dictionary };
