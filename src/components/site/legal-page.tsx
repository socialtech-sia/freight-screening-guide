import type { ReactNode } from "react";
import { dictionaries } from "@/content";
import { useDict, useLocale } from "@/lib/i18n";
import { legalMarkdown, legalMeta, renderLegal, type LegalDoc } from "@/lib/legal";
import type { Locale } from "@/content/site";
import { breadcrumbLd, pageHead } from "@/lib/seo";

export function legalHead(doc: LegalDoc | "disclaimer", locale: Locale) {
  const m = doc === "disclaimer" ? dictionaries[locale].legal.disclaimer.meta : legalMeta(doc, locale);
  return pageHead({
    locale, path: `/legal/${doc}`, title: m.title, description: m.description,
    jsonLd: [breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: m.title, path: `/legal/${doc}` }])],
  });
}

export function LegalShell({ toc, children }: { toc?: { id: string; text: string }[]; children: ReactNode }): React.JSX.Element {
  const d = useDict();
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[16rem_1fr]">
      <aside className="hidden lg:block">
        {toc && toc.length > 0 && (
          <nav aria-labelledby="toc-label" className="sticky top-28">
            <p id="toc-label" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{d.legal.common.tocLabel}</p>
            <ol className="mt-3 space-y-2 text-sm">
              {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted-foreground hover:text-primary">{t.text}</a></li>)}
            </ol>
          </nav>
        )}
      </aside>
      <article className="legal-prose min-w-0">{children}</article>
    </div>
  );
}

/** Markdown legal document rendered on the server; text is the live document, untouched. */
export function LegalMarkdown({ doc }: { doc: LegalDoc }): React.JSX.Element {
  const locale = useLocale();
  const r = renderLegal(legalMarkdown(doc, locale));
  return (
    <LegalShell toc={r.toc}>
      <div dangerouslySetInnerHTML={{ __html: r.html }} />
    </LegalShell>
  );
}
