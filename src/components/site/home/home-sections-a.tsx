import { CircleCheck, FileText, MapPin } from "lucide-react";
import { RouteMap } from "@/components/landing/route-concepts/route-map";
import { useDict } from "@/lib/i18n";
import { CaseCard } from "../case-card";
import { Heading, NumberedSteps, Section, TextLink } from "../ui";

export function RouteMapSection(): React.JSX.Element {
  const r = useDict().home.routeMap;
  const legend = [
    { k: "permitted", cls: "bg-verdict-positive" },
    { k: "conditional", cls: "bg-verdict-caution" },
    { k: "restricted", cls: "bg-verdict-negative" },
  ] as const;
  return (
    <section id="global-routes" aria-labelledby="routes-title" className="scroll-mt-24 route-preview-theme route-concept-bg relative isolate overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-route-signal"><span className="size-1.5 rounded-full bg-route-signal" aria-hidden />{r.coverage}</p>
          <h2 id="routes-title" className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-background sm:text-5xl">{r.title}</h2>
          <p className="mt-5 max-w-md leading-7 text-background/70">{r.sub}</p>
          <ul className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-background/85">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-route-signal" aria-hidden />{r.hub}</li>
            {legend.map((l) => <li key={l.k} className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${l.cls}`} aria-hidden />{r.statuses[l.k]}</li>)}
          </ul>
          <p className="mt-6 text-xs text-background/50">{r.note}</p>
        </div>
        <figure className="relative h-[320px] sm:h-[420px]" aria-label={r.mapAlt}>
          <RouteMap variant="background" active="route-a" />
          <figcaption className="sr-only">{r.mapAlt}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function DemoSection(): React.JSX.Element {
  const m = useDict().home.demo;
  return (
    <Section id="demo">
      <Heading eyebrow={m.eyebrow} title={m.title} lead={m.leadIn} />
      <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">{m.subtitle} · {m.asOf}</p>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {m.cases.map((c) => <CaseCard key={c.id} c={c} />)}
      </div>
    </Section>
  );
}

export function HowSection(): React.JSX.Element {
  const h = useDict().home.how;
  return (
    <Section id="how" tone="surface">
      <Heading title={h.title} lead={h.leadIn} />
      <NumberedSteps steps={h.steps} />
      <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-muted-foreground"><FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />{h.snapshotHint}</p>
    </Section>
  );
}

export function CodeSystemsSection(): React.JSX.Element {
  const c = useDict().home.codeSystems;
  return (
    <Section>
      <div className="glass-panel mx-auto max-w-4xl rounded-[2rem] p-8 text-center sm:p-12">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{c.title}</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {c.chips.map((x) => <li key={x} className="rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-accent-foreground">{x}</li>)}
        </ul>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">{c.body}</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">{c.note}</p>
      </div>
    </Section>
  );
}

export function CapabilitiesSection(): React.JSX.Element {
  const c = useDict().home.capabilities;
  return (
    <Section id="capabilities">
      <Heading eyebrow={c.eyebrow} title={c.title} lead={c.sub} />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map((i) => (
          <li key={i.id} className="glass-panel rounded-3xl p-6">
            <CircleCheck className="size-6 text-primary" aria-hidden />
            <h3 className="mt-4 text-lg font-bold">{i.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center"><TextLink to="/product">{c.cta.replace(/\s*→$/, "")}</TextLink></p>
    </Section>
  );
}

export function WhySection(): React.JSX.Element {
  const w = useDict().home.why;
  return (
    <Section tone="surface">
      <Heading title={w.title} lead={w.leadIn} />
      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {w.columns.map((c) => (
          <li key={c.t} className="rounded-3xl border border-border bg-background p-7">
            <h3 className="text-lg font-bold">{c.t}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{c.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
