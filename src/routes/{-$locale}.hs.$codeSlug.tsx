import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { fetchHsAltPaths, fetchHsProfile, hsLabels, hsSlug, isHsLocale, HS_LOCALES, type HsLocale } from "@/lib/hs";
import { lp } from "@/lib/i18n";
import { abs, breadcrumbLd, pageHead, ORG_ID } from "@/lib/seo";
import { HsProfileView, hsCapsule } from "@/components/site/hs-profile";

// Template for programmatic HS pages (/hs/<code>-<slug>, plus /de /pl /lt /et /lv like live).
// Data comes from the public CargoScreen API at request time; these URLs are not yet listed in
// the sitemap — bulk generation/listing is a separate, owner-approved slice.
export const Route = createFileRoute("/{-$locale}/hs/$codeSlug")({
  loader: async ({ params }) => {
    const locale = params.locale ?? "en";
    if (!isHsLocale(locale)) throw notFound();
    const m = params.codeSlug.match(/^(\d{10})(?:-(.*))?$/);
    if (!m) throw notFound();
    const r = await fetchHsProfile({ data: { code: m[1]!, lang: locale } });
    if (!r.ok) {
      if (r.kind === "not_found") throw notFound();
      throw new Error("HS data temporarily unavailable");
    }
    const canonical = `${r.profile.code}-${hsSlug(r.profile.description)}`;
    if (params.codeSlug !== canonical) throw redirect({ href: lp(locale, `/hs/${canonical}`), statusCode: 301 });
    const altPaths = await fetchHsAltPaths({ data: { code: r.profile.code } });
    altPaths[locale as HsLocale] = `/hs/${canonical}`;
    return { profile: r.profile, locale: locale as HsLocale, altPaths };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { profile: p, locale, altPaths } = loaderData;
    const t = hsLabels(locale);
    const path = `/hs/${p.code}-${hsSlug(p.description)}`;
    const directions = [...new Set(p.restrictions.map((r) => (t.direction as Record<string, string>)[r.direction] ?? r.direction))];
    const snap = p.freshness.sanctions_consolidated_to ?? "";
    const fresh = p.freshness.taric_updated_at?.slice(0, 10) ?? "";
    let description: string = p.restrictions.length
      ? t.metaDescMeasures({ code: p.code, description: p.description, measureCount: p.restrictions.length, directions, snap, fresh })
      : t.metaDescEmpty(p.code, p.description, snap);
    if (description.length > 158) description = description.slice(0, description.lastIndexOf(" ", 154)) + "…";
    const short = p.description.length > 34 ? p.description.slice(0, p.description.lastIndexOf(" ", 33)) + "…" : p.description;
    const title = `HS ${p.code} — ${short} | CargoScreen`;
    const webPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `HS ${p.code} — ${p.description}`,
      url: abs(lp(locale, path)),
      inLanguage: locale,
      dateModified: p.freshness.taric_updated_at ?? undefined,
      description: hsCapsule(p, locale),
      publisher: { "@id": ORG_ID },
      about: {
        "@type": "DefinedTerm",
        name: p.description,
        termCode: p.code,
        inDefinedTermSet: { "@type": "DefinedTermSet", name: "EU Combined Nomenclature / TARIC" },
      },
    };
    return pageHead({
      locale, path, title, description, ogType: "article", locales: HS_LOCALES.filter((l) => altPaths[l]), altPaths,
      jsonLd: [webPage, breadcrumbLd(locale, [{ name: t.bcRoot, path: "/" }, { name: t.bcCodes, path: "/hs" }, { name: `HS ${p.code}`, path }])],
    });
  },
  component: HsCodePage,
});

function HsCodePage(): React.JSX.Element {
  const { profile, locale } = Route.useLoaderData();
  return <HsProfileView p={profile} l={locale} />;
}
