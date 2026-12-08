import { SectionHeading } from "./section-heading";
import { VerdictCard, type VerdictCardProps } from "./verdict-card";

const CASES: VerdictCardProps[] = [
  { direction: "Export", route: "EU → KG", verdict: "block", reason: "Machine tool listed as dual-use / Common High Priority item. Export to Kyrgyzstan flagged under anti-circumvention monitoring for suspected re-export to Russia.", source: "Reg. (EU) 2021/821, Annex I →" },
  { direction: "Import", route: "RU → DE", verdict: "review", reason: "Restriction applies with a wind-down period for contracts concluded before the cut-off date. Documentary evidence of contract date required.", source: "Reg. (EU) 833/2014, Article 3g →" },
  { direction: "Import", route: "DE → FR", verdict: "clear", reason: "Intra-EU movement. No customs duties, no sanctions match, no export licence required.", source: "TFEU Art. 28 →" },
];

export function DemoSection(): React.JSX.Element {
  return (
    <section id="demo" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Live examples" title="What does a CargoScreen verdict look like?" text="Every result is a single verdict — Do not ship, Review required or Clear to ship — attached to the exact regulation that produced it." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CASES.map((c) => <VerdictCard key={c.route} {...c} />)}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">Real screenings from live EU TARIC and EUR-Lex data as of 17 Jul 2026.</p>
      </div>
    </section>
  );
}
