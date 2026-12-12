import { en, type Dictionary } from "@/content/en";

/**
 * Localization architecture.
 * English is live today. To add French or Arabic:
 *   1. Copy src/content/en.ts to fr.ts / ar.ts and translate every string
 *      (TypeScript will flag any missing key, because it must match `Dictionary`).
 *   2. Register it in `dictionaries` below.
 *   3. Move pages under src/app/[locale]/ and pass `locale` to getDictionary().
 * Arabic is right-to-left: the layout reads `localeDirection` to set <html dir>.
 */
export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fr: "ltr",
  ar: "rtl",
};

const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? en;
}
