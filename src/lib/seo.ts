// Per-route <head> builder: title, description, canonical, robots, hreflang, Open Graph, Twitter
// and JSON-LD. Every content route calls pageHead(); the root only holds safe sitewide defaults.
import { LOCALES, LOCALE_META, SITE, SITE_URL, type Locale } from "@/content/site";
import { lp } from "./i18n";

/** Origin for absolute asset URLs (og:image, logo). Set VITE_ASSET_ORIGIN on the A/B host build. */
export const ASSET_ORIGIN: string = (import.meta.env["VITE_ASSET_ORIGIN"] as string | undefined) || SITE_URL;
export const OG_IMAGE = { path: "/og/cargoscreen-og.png", width: 1200, height: 630 };

export const abs = (path: string): string => SITE_URL + (path === "/" ? "/" : path);
export const assetUrl = (path: string): string => ASSET_ORIGIN + path;

export type JsonLd = Record<string, unknown>;

export interface PageHeadInput {
  locale: Locale;
  /** Unlocalized path, e.g. "/pricing". */
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  ogType?: "website" | "article";
  /** Locales this page exists in (defaults to all 8). */
  locales?: readonly Locale[];
  /** Per-locale path when it differs from `path` (e.g. HS pages with localized slugs). */
  altPaths?: Partial<Record<Locale, string>>;
  jsonLd?: JsonLd[];
  imageAlt?: string;
}

export function pageHead(p: PageHeadInput) {
  const url = abs(lp(p.locale, p.path));
  const locales = p.locales ?? LOCALES;
  const image = assetUrl(OG_IMAGE.path);
  const alt = p.imageAlt ?? `${SITE.brand} — ${p.title}`;
  const meta = [
    { title: p.title },
    { name: "description", content: p.description },
    { name: "robots", content: p.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large" },
    { property: "og:title", content: p.title },
    { property: "og:description", content: p.description },
    { property: "og:url", content: url },
    { property: "og:type", content: p.ogType ?? "website" },
    { property: "og:site_name", content: SITE.brand },
    { property: "og:locale", content: LOCALE_META[p.locale].og },
    ...locales.filter((l) => l !== p.locale).map((l) => ({ property: "og:locale:alternate", content: LOCALE_META[l].og })),
    { property: "og:image", content: image },
    { property: "og:image:width", content: String(OG_IMAGE.width) },
    { property: "og:image:height", content: String(OG_IMAGE.height) },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: p.title },
    { name: "twitter:description", content: p.description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
  ];
  const links = p.noindex ? [{ rel: "canonical", href: url }] : [
    { rel: "canonical", href: url },
    ...locales.map((l) => ({ rel: "alternate", hrefLang: l, href: abs(lp(l, p.altPaths?.[l] ?? p.path)) })),
    ...(locales.includes("en") ? [{ rel: "alternate", hrefLang: "x-default", href: abs(p.altPaths?.en ?? p.path) }] : []),
  ];
  const scripts = (p.jsonLd ?? []).map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) }));
  return { meta, links, scripts };
}

/* ---------- JSON-LD builders ---------- */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const APP_ID = `${SITE_URL}/#software`;

export function organizationLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.brand,
    legalName: SITE.legalEntity,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: assetUrl("/favicon-512.png"), width: 512, height: 512 },
    email: SITE.supportEmail,
    identifier: { "@type": "PropertyValue", propertyID: "LV company register", value: SITE.regNr },
    address: { "@type": "PostalAddress", streetAddress: SITE.streetAddress, addressLocality: SITE.locality, postalCode: SITE.postalCode, addressCountry: SITE.country },
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.supportEmail, availableLanguage: [...LOCALES] },
  };
}

export function websiteLd(): JsonLd {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": WEBSITE_ID, name: SITE.brand, url: `${SITE_URL}/`, inLanguage: [...LOCALES], publisher: { "@id": ORG_ID } };
}

export function breadcrumbLd(locale: Locale, trail: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(lp(locale, t.path)) })),
  };
}

export function faqLd(items: { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function offersLd(plans: { name: string; price: number | null; annual: number | null; description: string }[]): JsonLd[] {
  return plans.flatMap((p) => p.price === null ? [] : [{
    "@type": "Offer",
    name: p.name,
    description: p.description,
    price: p.price,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/pricing`,
    priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "EUR", unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" }, valueAddedTaxIncluded: false },
  }]);
}

export function softwareAppLd(locale: Locale, description: string, offers: JsonLd[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": APP_ID,
    name: SITE.brand,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Trade compliance screening",
    operatingSystem: "Web",
    url: abs(lp(locale, "/")),
    description,
    inLanguage: locale,
    publisher: { "@id": ORG_ID },
    offers: { "@type": "AggregateOffer", priceCurrency: "EUR", lowPrice: 0, highPrice: 299, offerCount: offers.length, offers },
  };
}
