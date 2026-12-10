import { Outlet, createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { DEFAULT_LOCALE, isLocale } from "@/content/site";
import { SiteChrome } from "@/components/site/site-chrome";

// Optional locale prefix: English at the root, /ru /uk /lv /pl /de /lt /et for the rest.
export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params, location }) => {
    const l = params.locale;
    // ?lang=xx anywhere → 301 to the subfolder path without the query (live behaviour).
    const langQ = typeof (location.search as Record<string, unknown>)["lang"] === "string" ? String((location.search as Record<string, unknown>)["lang"]).toLowerCase() : null;
    if (langQ) {
      const base = l && (isLocale(l) || l === DEFAULT_LOCALE) ? location.pathname.slice(l.length + 1) || "/" : location.pathname;
      if (langQ === DEFAULT_LOCALE) throw redirect({ href: base, statusCode: 301 });
      if (isLocale(langQ)) throw redirect({ href: base === "/" ? `/${langQ}` : `/${langQ}${base}`, statusCode: 301 });
      throw redirect({ href: location.pathname, statusCode: 301 });
    }
    if (l === undefined) return;
    if (l === DEFAULT_LOCALE) {
      // /en/pricing → /pricing (the live site does the same).
      const rest = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
      throw redirect({ href: rest + (location.searchStr ?? ""), statusCode: 301 });
    }
    if (!isLocale(l)) throw notFound();
  },
  component: LocaleLayout,
});

function LocaleLayout(): React.JSX.Element {
  return (
    <SiteChrome>
      <Outlet />
    </SiteChrome>
  );
}
