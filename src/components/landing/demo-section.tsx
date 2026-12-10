import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./section-heading";
import { VerdictCard, type VerdictCardProps } from "./verdict-card";

const CASES: VerdictCardProps[] = [
  { direction: "Export", route: "EU → KG", verdict: "block", code: "8457 10 10 00", product: "Horizontal machining centres for metal", reason: "Machine tool listed as dual-use / Common High Priority item. Export to Kyrgyzstan flagged under anti-circumvention monitoring for suspected re-export to Russia.", source: "Reg. (EU) 2021/821, Annex I →" },
  { direction: "Import", route: "RU → DE", verdict: "review", code: "7208 51 20 00", product: "Hot-rolled flat steel, > 15 mm thick", reason: "Restriction applies with a wind-down period for contracts concluded before the cut-off date. Documentary evidence of contract date required.", source: "Reg. (EU) 833/2014, Article 3g →" },
  { direction: "Import", route: "DE → FR", verdict: "clear", code: "2204 21 79 00", product: "Bordeaux red wine, bottles ≤ 2 l", reason: "Intra-EU movement. No customs duties, no sanctions match, no export licence required.", source: "TFEU Art. 28 →" },
];

export function DemoSection(): React.JSX.Element {
  return (
    <section id="demo" className="relative overflow-hidden bg-surface py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-1/2 size-72 rounded-full bg-destructive/20 blur-3xl" />
        <div className="absolute left-1/2 top-[45%] size-72 -translate-x-1/2 rounded-full bg-warning/25 blur-3xl" />
        <div className="absolute right-[8%] top-1/2 size-72 rounded-full bg-success/25 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Live examples" title="What does a CargoScreen verdict look like?" text="Every result is a single verdict — Do not ship, Review required or Clear to ship — attached to the exact regulation that produced it." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CASES.map((c) => <Link key={c.route} to="/verdict-concepts" target="_blank" aria-label={`Open verdict card concepts: ${c.route}`} className="block rounded-3xl transition-transform hover:-translate-y-1"><VerdictCard {...c} /></Link>)}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">Real screenings from live EU TARIC and EUR-Lex data as of 17 Jul 2026.</p>
      </div>
    </section>
  );
}
