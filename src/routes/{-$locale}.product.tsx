import { createFileRoute } from "@tanstack/react-router";
import { Database, Languages, Lightbulb, Users } from "lucide-react";
import { dictionaries, type Dictionary } from "@/content";
import { toLocale, useDict } from "@/lib/i18n";
import { appLd } from "@/lib/offers";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { CtaBand, Disclaimer, Heading, PageHero, PrimaryCta, Section } from "@/components/site/ui";

type P = Dictionary["product"];
type ItemKey = "screening" | "smartCheck" | "classify" | "batch" | "counterparty" | "snapshot" | "windDown" | "profile" | "reasoning";
// Feature groups in live order.
const GROUPS: { g: keyof P["groups"]; items: ItemKey[] }[] = [
  { g: "input", items: ["screening", "smartCheck", "classify", "batch"] },
  { g: "parties", items: ["counterparty"] },
  { g: "proof", items: ["snapshot", "windDown"] },
  { g: "code", items: ["profile"] },
  { g: "reasoning", items: ["reasoning"] },
];

export const Route = createFileRoute("/{-$locale}/product")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const d = dictionaries[locale];
    return pageHead({
      locale, path: "/product", title: d.product.seo.title, description: d.product.seo.description,
      jsonLd: [appLd(locale, d.product.seo.description), breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: d.common.nav.product, path: "/product" }])],
    });
  },
  component: ProductPage,
});

function Feature({ k, p, d2 }: { k: ItemKey; p: P; d2: string }): React.JSX.Element {
  const it = p[k] as { id: string; t: string; d: string; example?: string; exampleWithRoute?: string; exampleNoRoute?: string; note?: string; extra?: string; withD2?: boolean };
  const examples = [it.example, it.exampleWithRoute, it.exampleNoRoute].filter(Boolean) as string[];
  return (
    <article id={it.id} className="glass-panel scroll-mt-28 rounded-3xl p-7">
      <h3 className="text-xl font-bold text-foreground">{it.t}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{it.d}</p>
      {examples.map((e) => (
        <p key={e} className="mt-4 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-accent-foreground"><Lightbulb className="mr-1.5 inline size-4" aria-hidden />{e}</p>
      ))}
      {it.extra && <p className="mt-3 text-sm text-muted-foreground">{it.extra}</p>}
      {it.note && <p className="mt-3 text-sm text-muted-foreground">{it.note}</p>}
      {it.withD2 && <Disclaimer text={d2} className="mt-4" />}
    </article>
  );
}

function ProductPage(): React.JSX.Element {
  const d = useDict();
  const p = d.product;
  const cross = [
    { ...p.crosscut.data, Icon: Database },
    { ...p.crosscut.languages, Icon: Languages },
    { ...p.crosscut.team, Icon: Users },
  ];
  return (
    <>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.h1} sub={p.hero.sub}>
        <PrimaryCta>{p.hero.cta}</PrimaryCta>
      </PageHero>
      {GROUPS.map(({ g, items }, i) => (
        <Section key={g} tone={i % 2 ? "surface" : undefined}>
          <Heading eyebrow={p.groups[g].eyebrow} title={p.groups[g].title} />
          <div className={`mt-12 grid gap-6 ${items.length > 1 ? "lg:grid-cols-2" : "mx-auto max-w-3xl"}`}>
            {items.map((k) => <Feature key={k} k={k} p={p} d2={d.disclaimers.D2} />)}
          </div>
        </Section>
      ))}
      <Section>
        <Heading eyebrow={p.crosscut.eyebrow} title={p.crosscut.title} />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {cross.map(({ Icon, ...c }) => (
            <li key={c.t} className="glass-panel rounded-3xl p-7">
              <Icon className="size-7 text-primary" aria-hidden />
              <h3 className="mt-4 text-lg font-bold">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              {"note" in c && c.note && <p className="mt-2 text-xs text-muted-foreground">{c.note}</p>}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title={p.cta.slogan} primary={p.cta.primary} secondary={p.cta.secondary} secondaryHref="/pricing" />
    </>
  );
}
