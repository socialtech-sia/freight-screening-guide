import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { track } from "@/lib/analytics";
import { Check, Minus } from "lucide-react";
import { dictionaries } from "@/content";
import { PLANS, matrixRows } from "@/content/plans";
import { SITE_URL } from "@/content/site";
import { toLocale, useDict, useLocale } from "@/lib/i18n";
import { planOffers } from "@/lib/offers";
import { ORG_ID, assetUrl, breadcrumbLd, faqLd, pageHead } from "@/lib/seo";
import { FaqList, Heading, PageHero, Section } from "@/components/site/ui";
import { PricingCards } from "@/components/site/pricing-cards";

export const Route = createFileRoute("/{-$locale}/pricing")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const d = dictionaries[locale];
    const m = d.pricing.meta;
    const product = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "CargoScreen",
      description: m.description,
      brand: { "@type": "Brand", name: "CargoScreen" },
      manufacturer: { "@id": ORG_ID },
      image: assetUrl("/og/cargoscreen-og.png"),
      url: `${SITE_URL}/pricing`,
      offers: { "@type": "AggregateOffer", priceCurrency: "EUR", lowPrice: 0, highPrice: 299, offerCount: 4, offers: planOffers(locale) },
    };
    return pageHead({
      locale, path: "/pricing", title: m.title, description: m.description,
      jsonLd: [product, faqLd(d.pricing.billingFaq.items), breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: d.common.nav.pricing, path: "/pricing" }])],
    });
  },
  component: PricingPage,
});

function Cell({ v }: { v: string | boolean }): React.JSX.Element {
  if (v === true) return <><Check className="mx-auto size-5 text-primary" aria-hidden /><span className="sr-only">✓</span></>;
  if (v === false) return <><Minus className="mx-auto size-4 text-muted-foreground" aria-hidden /><span className="sr-only">—</span></>;
  return <>{v}</>;
}

function PricingPage(): React.JSX.Element {
  const d = useDict();
  const viewLocale = useLocale();
  const viewTracked = useRef(false);
  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    track("ViewContent", { locale: viewLocale, content_name: "pricing" });
  }, [viewLocale]);
  const locale = useLocale();
  const pr = d.pricing;
  const p = d.common.plans;
  return (
    <>
      <PageHero title={pr.h1} sub={pr.sub} />
      <section aria-label={p.ariaBilling} className="mx-auto max-w-7xl px-6 pb-8">
        <p className="mx-auto mb-10 max-w-2xl text-center text-sm font-semibold text-foreground/80">{pr.anchor}</p>
        <h2 className="sr-only">{pr.meta.title}</h2>
        <PricingCards labels={{ monthly: pr.monthly, annual: pr.annual }} />
      </section>
      <Section id="compare">
        <Heading title={pr.compareTitle} lead={pr.compareSub} />
        <div className="mt-12 overflow-x-auto rounded-3xl border border-border">
          <table className="w-full min-w-[720px] text-sm">
            <caption className="sr-only">{pr.compareTitle}</caption>
            <thead className="bg-muted">
              <tr>
                <th scope="col" className="px-5 py-4 text-left font-bold">{pr.columns.feature}</th>
                {PLANS.map((x) => <th key={x.code} scope="col" className={`px-4 py-4 text-center font-bold ${x.highlight ? "text-primary" : ""}`}>{p.names[x.code]}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {matrixRows(p, locale).map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="px-5 py-3.5 text-left font-semibold text-foreground">
                    {r.label}{r.coming && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">{pr.columns.coming}</span>}
                  </th>
                  {r.values.map((v, i) => <td key={i} className="px-4 py-3.5 text-center text-muted-foreground"><Cell v={v} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="billing-faq" tone="surface">
        <Heading title={pr.billingFaq.title} />
        <FaqList items={pr.billingFaq.items} />
      </Section>
    </>
  );
}
