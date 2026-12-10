import { FileText, Stamp } from "lucide-react";
import taric from "@/assets/source-taric.png.asset.json";
import eurlex from "@/assets/source-eurlex.png.asset.json";
import ofac from "@/assets/source-ofac.png.asset.json";
import un from "@/assets/source-un.png.asset.json";
import ofsi from "@/assets/source-ofsi.png.asset.json";
import { useDict } from "@/lib/i18n";
import { FaqList, Heading, Section, TextLink } from "../ui";
import { LLink } from "../llink";
import { PricingCards } from "../pricing-cards";

export function TrustSection(): React.JSX.Element {
  const t = useDict().home.trust;
  return (
    <Section id="data">
      <Heading title={t.title} lead={t.leadIn} />
      <dl className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.stats.map((s) => (
          <div key={s.k} className="glass-panel rounded-3xl p-6">
            <dt className="text-lg font-extrabold text-primary">{s.k}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">{t.packages}</p>
      <p className="mt-6 text-center"><TextLink to="/data">{t.cta.replace(/\s*→$/, "")}</TextLink></p>
    </Section>
  );
}

export function SnapshotSection(): React.JSX.Element {
  const s = useDict().home.snapshot;
  return (
    <Section tone="surface">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{s.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
          <p className="mt-4 font-semibold text-foreground">{s.caption}</p>
        </div>
        <figure className="glass-panel relative rounded-[2rem] p-7">
          <p className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <span className="flex items-center gap-2"><FileText className="size-4 text-primary" aria-hidden />{s.pdfLabel}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-accent-foreground"><Stamp className="size-3.5" aria-hidden />{s.badgeDate}</span>
          </p>
          <dl className="mt-6 divide-y divide-border">
            {s.rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                <dt className="font-semibold text-muted-foreground">{r.k}</dt>
                <dd className="font-bold text-foreground">{r.v}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </Section>
  );
}

export function WhoSection(): React.JSX.Element {
  const d = useDict();
  const w = d.home.who;
  return (
    <Section>
      <Heading title={w.title} lead={w.leadIn} />
      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {w.segments.map((s) => (
          <li key={s.href} className="glass-panel flex flex-col rounded-3xl p-7">
            <h3 className="text-xl font-extrabold">{s.role}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-bold text-verdict-negative">{d.common.misc.pain}</dt><dd className="mt-1 text-muted-foreground">{s.pain}</dd></div>
              <div><dt className="font-bold text-primary">{d.common.misc.win}</dt><dd className="mt-1 text-muted-foreground">{s.win}</dd></div>
            </dl>
            <p className="mt-auto pt-6"><TextLink to={s.href}>{d.common.misc.seeHowItFits}<span className="sr-only">: {s.role}</span></TextLink></p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PricingTeaser(): React.JSX.Element {
  const p = useDict().home.pricing;
  return (
    <Section id="pricing" tone="surface">
      <Heading title={p.title} lead={p.anchor} />
      <div className="mt-10"><PricingCards labels={{ monthly: p.monthly, annual: p.annual }} /></div>
      <p className="mt-10 text-center"><TextLink to="/pricing">{p.compareAll.replace(/\s*→$/, "")}</TextLink></p>
    </Section>
  );
}

export function FaqSection(): React.JSX.Element {
  const f = useDict().home.faq;
  return (
    <Section id="faq">
      <Heading title={f.title} />
      <FaqList items={f.items} />
    </Section>
  );
}

const SOURCES = [
  { name: "EU TARIC", logo: taric.url, href: "https://ec.europa.eu/taxation_customs/dds2/taric/" },
  { name: "EUR-Lex", logo: eurlex.url, href: "https://eur-lex.europa.eu/" },
  { name: "OFAC", logo: ofac.url, href: "https://ofac.treasury.gov/" },
  { name: "UN", logo: un.url, href: "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list" },
  { name: "UK OFSI", logo: ofsi.url, href: "https://www.gov.uk/government/organisations/office-of-financial-sanctions-implementation" },
];

export function SourcesSection(): React.JSX.Element {
  const s = useDict().home.sources;
  return (
    <section aria-labelledby="sources-title" className="mx-auto max-w-7xl px-6 pb-4 pt-8">
      <h2 id="sources-title" className="text-center text-sm font-bold uppercase tracking-wider text-foreground">{s.title}</h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">{s.note}</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {SOURCES.map((x) => (
          <li key={x.name}>
            <LLink to={x.href} className="group flex items-center gap-3">
              <img src={x.logo} alt="" width="56" height="36" loading="lazy" decoding="async" className="h-9 w-auto max-w-14 object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" />
              <span className="text-base font-black text-foreground/70 group-hover:text-foreground">{x.name}</span>
            </LLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
