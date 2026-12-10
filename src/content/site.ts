// Site-wide facts, mirrored from the live cargoscreen.eu config (SITE in src/config/site.ts there).
export const SITE = {
  brand: "CargoScreen",
  legalEntity: "social.tech SIA",
  regNr: "40203514705",
  city: "Rīga, Latvia",
  streetAddress: "Augusta Dombrovska 75k-2-8",
  locality: "Rīga",
  postalCode: "LV-1015",
  country: "LV",
  address: "Augusta Dombrovska 75k-2-8, Rīga LV-1015, Latvia",
  appUrl: "https://app.cargoscreen.eu",
  signupUrl: "https://app.cargoscreen.eu/signup",
  loginUrl: "https://app.cargoscreen.eu/login",
  supportEmail: "info@cargoscreen.eu",
  privacyEmail: "info@cargoscreen.eu",
  legalLastUpdated: "19 Aug 2026",
} as const;

/** Canonical origin. v2 is an A/B host of the same site, so canonicals point at the production origin. */
export const SITE_URL = "https://cargoscreen.eu";

export const LOCALES = ["en", "ru", "uk", "lv", "pl", "de", "lt", "et"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<Locale, { label: string; native: string; og: string }> = {
  en: { label: "English", native: "English", og: "en_GB" },
  ru: { label: "Russian", native: "Русский", og: "ru_RU" },
  uk: { label: "Ukrainian", native: "Українська", og: "uk_UA" },
  lv: { label: "Latvian", native: "Latviešu", og: "lv_LV" },
  pl: { label: "Polish", native: "Polski", og: "pl_PL" },
  de: { label: "German", native: "Deutsch", og: "de_DE" },
  lt: { label: "Lithuanian", native: "Lietuvių", og: "lt_LT" },
  et: { label: "Estonian", native: "Eesti", og: "et_EE" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (LOCALES as readonly string[]).includes(v);
}

/** Replace {brand}, {legalEntity}, … and any extra {key} in a dictionary string. */
export function fmt(s: string, vars: Record<string, string | number> = {}): string {
  const all: Record<string, string | number> = { ...SITE, ...vars };
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in all ? String(all[k]) : m));
}
