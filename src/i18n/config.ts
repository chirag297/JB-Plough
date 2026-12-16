export const locales = ["en", "gu"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Text that exists in both languages. */
export type Localized<T = string> = Record<Locale, T>;

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", short: "EN", htmlLang: "en-IN", ogLocale: "en_IN" },
  gu: { label: "ગુજરાતી", short: "ગુ", htmlLang: "gu-IN", ogLocale: "gu_IN" },
};
