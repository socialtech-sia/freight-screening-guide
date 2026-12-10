import { useParams } from "@tanstack/react-router";
import { dictionaries, type Dictionary } from "@/content";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/content/site";

/** Locale from the optional {-$locale} path segment; English lives at the root. */
export function useLocale(): Locale {
  const params = useParams({ strict: false }) as { locale?: string };
  return isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
}

export function useDict(): Dictionary {
  return dictionaries[useLocale()];
}

export function toLocale(v: unknown): Locale {
  return isLocale(v) ? v : DEFAULT_LOCALE;
}

/** Localized path: "/pricing" → "/ru/pricing"; English stays unprefixed. */
export function lp(locale: Locale, path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Strip a leading locale segment: "/ru/pricing" → "/pricing". */
export function unlocalize(pathname: string): string {
  const m = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
  if (m && isLocale(m[1])) return m[2] || "/";
  return pathname || "/";
}
