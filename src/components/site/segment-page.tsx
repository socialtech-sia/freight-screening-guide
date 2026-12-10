import { CircleAlert } from "lucide-react";
import { SEGMENT_PATHS, dictionaries, type SegmentKey } from "@/content";
import type { PlanCode } from "@/content/plans";
import type { Locale } from "@/content/site";
import { useDict } from "@/lib/i18n";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { CaseCard } from "./case-card";
import { PricingCards } from "./pricing-cards";
import { CtaBand, Heading, NumberedSteps, PageHero, PrimaryCta, Section, SecondaryCta, TextLink } from "./ui";

export function segmentHead(seg: SegmentKey, locale: Locale) {
  const d = dictionaries[locale];
  const s = d.segments[seg];
  return pageHead({
    locale, path: SEGMENT_PATHS[seg], title: s.meta.title, description: s.meta.description,
    jsonLd: [breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: s.h1, path: SEGMENT_PATHS[seg] }])],
  });
}

export function SegmentPage({ seg }: { seg: SegmentKey }): React.JSX.Element {
  const d = useDict();
  const s = d.segments[seg];
  const c = d.home.demo.cases.find((x) => x.id === s.scenario.caseId);
  return (
    <>
      <PageHero title={s.h1} sub={s.heroSub}>
        <PrimaryCta>{s.ctaPrimary}</PrimaryCta>
        <SecondaryCta href="#scenario">{s.ctaSecondary}</SecondaryCta>
      </PageHero>
      <Section id="problem" tone="surface">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{s.problem.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.problem.lead}</p>
          <ul className="mt-6 space-y-3">
            {s.problem.bullets.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl bg-background p-4 text-foreground"><CircleAlert className="mt-0.5 size-5 shrink-0 text-verdict-negative" aria-hidden />{b}</li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="workflow">
        <Heading title={s.fit.title} />
        <NumberedSteps steps={s.fit.steps} />
      </Section>
      <Section id="scenario" tone="surface">
        <Heading title={s.scenario.title} />
        <div className="mx-auto mt-12 max-w-xl">{c && <CaseCard c={c} />}</div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-muted-foreground">{s.scenario.note}</p>
      </Section>
      <Section id="plan">
        <Heading title={s.plan.title} lead={s.plan.note} />
        <div className="mt-10"><PricingCards only={s.plan.recommended as PlanCode} labels={{ monthly: d.home.pricing.monthly, annual: d.home.pricing.annual }} /></div>
        <p className="mt-8 text-center"><TextLink to="/pricing">{d.common.misc.compareAllPlans.replace(/\s*→$/, "")}</TextLink></p>
      </Section>
      <CtaBand title={s.finalCta.title} sub={s.finalCta.sub} primary={s.ctaPrimary} />
    </>
  );
}
