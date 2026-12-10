import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Camera, Quote, Search } from "lucide-react";
import { dictionaries } from "@/content";
import { fmt } from "@/content/site";
import { lp, toLocale, useDict } from "@/lib/i18n";
import { ORG_ID, abs, breadcrumbLd, pageHead } from "@/lib/seo";
import { CompanyDetails } from "@/components/site/company-details";
import { CtaBand, Heading, PageHero, Section } from "@/components/site/ui";

const ICONS = [Search, Quote, Camera, BadgeCheck];

export const Route = createFileRoute("/{-$locale}/about")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const d = dictionaries[locale];
    const about = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: d.about.meta.title,
      description: d.about.meta.description,
      url: abs(lp(locale, "/about")),
      inLanguage: locale,
      mainEntity: { "@id": ORG_ID },
    };
    return pageHead({
      locale, path: "/about", title: d.about.meta.title, description: d.about.meta.description,
      jsonLd: [about, breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: d.common.footer.links.about, path: "/about" }])],
    });
  },
  component: AboutPage,
});

function AboutPage(): React.JSX.Element {
  const a = useDict().about;
  return (
    <>
      <PageHero title={a.h1} sub={a.sub} />
      <Section>
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
          <article>
            <h2 className="text-3xl font-extrabold tracking-tight">{a.what.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{fmt(a.what.body)}</p>
          </article>
          <article>
            <h2 className="text-3xl font-extrabold tracking-tight">{a.why.title}</h2>
            {a.why.paragraphs.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed text-muted-foreground">{fmt(p)}</p>)}
          </article>
        </div>
      </Section>
      <Section tone="surface">
        <Heading title={a.how.title} />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.how.principles.map((p, i) => {
            const Icon = ICONS[i] ?? Search;
            return (
              <li key={p.t} className="glass-panel rounded-3xl p-6">
                <Icon className="size-7 text-primary" aria-hidden />
                <h3 className="mt-4 text-lg font-bold">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section>
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <article>
            <h2 className="text-3xl font-extrabold tracking-tight">{a.company.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{fmt(a.company.body)}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{fmt(a.company.contactLine)}</p>
          </article>
          <CompanyDetails />
        </div>
      </Section>
      <CtaBand title={a.finalCta.title} primary={a.finalCta.primary} secondary={a.finalCta.secondary} />
    </>
  );
}
