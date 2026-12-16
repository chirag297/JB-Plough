import en, { type Dictionary } from "./dictionaries/en";
import gu from "./dictionaries/gu";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, gu };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

export type { Dictionary };
