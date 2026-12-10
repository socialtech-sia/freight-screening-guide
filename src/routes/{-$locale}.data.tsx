import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Database, FileSearch, Map, Scale, Users } from "lucide-react";
import { dictionaries } from "@/content";
import { fmt } from "@/content/site";
import { toLocale, useDict } from "@/lib/i18n";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { Heading, PageHero, PrimaryCta, Section, SecondaryCta } from "@/components/site/ui";

const ICONS = { taric: Database, sanctions: Scale, parties: Users } as const;

export const Route = createFileRoute("/{-$locale}/data")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const d = dictionaries[locale];
    const dataset = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: d.data.layers[0]!.title,
      description: d.data.meta.description,
      isBasedOn: ["https://ec.europa.eu/taxation_customs/dds2/taric/", "https://eur-lex.europa.eu/eli/reg/2014/833/oj", "https://eur-lex.europa.eu/eli/reg/2006/765/oj"],
      creator: { "@id": "https://cargoscreen.eu/#organization" },
      inLanguage: locale,
    };
    return pageHead({
      locale, path: "/data", title: d.data.meta.title, description: d.data.meta.description,
      jsonLd: [dataset, breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: d.common.nav.data, path: "/data" }])],
    });
  },
  component: DataPage,
});

function DataPage(): React.JSX.Element {
  const d = useDict();
  const x = d.data;
  const blocks = [
    { id: "cadence", t: x.cadenceTitle, b: x.cadence, Icon: CalendarClock },
    { id: "roadmap", t: x.roadmapTitle, b: x.roadmap, Icon: Map },
    { id: "methodology", t: x.methodTitle, b: x.method, Icon: FileSearch },
  ];
  return (
    <>
      <PageHero title={x.h1} sub={x.sub} />
      <Section id="coverage" tone="surface">
        <Heading title={x.coverageTitle} />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {x.layers.map((l) => {
            const Icon = ICONS[l.id as keyof typeof ICONS] ?? Database;
            const layer = l as typeof l & { measures?: string; codes?: string };
            return (
              <li key={l.id} id={l.id} className="glass-panel rounded-3xl p-7">
                <Icon className="size-7 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-bold">{l.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{fmt(l.body, { measures: layer.measures ?? "", codes: layer.codes ?? "" })}</p>
              </li>
            );
          })}
        </ul>
      </Section>
      {blocks.map((b) => (
        <Section key={b.id} id={b.id}>
          <div className="mx-auto flex max-w-3xl gap-5">
            <b.Icon className="mt-2 size-8 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">{b.t}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{b.b}</p>
            </div>
          </div>
        </Section>
      ))}
      <div className="flex flex-wrap justify-center gap-3 pb-24">
        <SecondaryCta href="/#demo">{x.ctaPrimary}</SecondaryCta>
        <PrimaryCta>{x.ctaSecondary}</PrimaryCta>
      </div>
    </>
  );
}
