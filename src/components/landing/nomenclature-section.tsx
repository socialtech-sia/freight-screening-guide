import { Boxes, Database, MapPinned } from "lucide-react";
import { SectionHeading } from "./section-heading";

const SYSTEMS = [
  {
    Icon: Database,
    name: "EU TARIC / CN",
    status: "Live",
    text: "The live nomenclature for EU commodity codes, customs measures and per-leg screening.",
    structure: "TARIC code structure",
  },
  {
    Icon: MapPinned,
    name: "UKTZED",
    status: "Roadmap",
    text: "Ukrainian commodity-code coverage is planned. National duty rates will follow in a later stage.",
    structure: "UKTZED code structure",
  },
  {
    Icon: Boxes,
    name: "EAEU TN VED",
    status: "Roadmap",
    text: "EAEU commodity-code coverage is planned. National duty rates will follow in a later stage.",
    structure: "TN VED code structure",
  },
];

const CODE_LEVELS = [
  { code: "84", label: "Chapter" },
  { code: "8457", label: "Heading" },
  { code: "8457 10", label: "Subheading" },
];

export function NomenclatureSection(): React.JSX.Element {
  return (
    <section id="nomenclatures" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute -right-24 top-20 size-80 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Nomenclatures" title="Your code. Your system." text="One screening workflow, with current coverage and future plans stated clearly." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SYSTEMS.map((system) => (
            <article key={system.name} className="glass-panel flex flex-col rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-muted text-foreground"><system.Icon className="size-6" /></div>
                <span className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-bold text-muted-foreground">{system.status}</span>
              </div>
              <h3 className="mt-7 text-xl font-extrabold text-foreground">{system.name}</h3>
              <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">{system.text}</p>
              <div className="mt-6 overflow-hidden rounded-2xl bg-foreground p-5 text-background shadow-xl">
                <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-wider text-background/45"><span>Example · machining centres</span><span>10 digits</span></div>
                <p className="mt-5 whitespace-nowrap font-mono text-2xl font-bold tracking-[0.12em]">8457100000</p>
                <div className="mt-5 h-px bg-background/10" />
                <p className="mt-3 text-[10px] font-medium uppercase tracking-wider text-background/45">{system.structure}</p>
              </div>
              <div className="mt-4 rounded-2xl border border-border bg-surface/80 px-4 py-2">
                {CODE_LEVELS.map((level) => (
                  <div key={level.label} className="flex items-center justify-between gap-4 border-b border-border py-2.5 text-xs last:border-0">
                    <code className="font-mono font-bold text-foreground">{level.code}</code>
                    <span className="text-muted-foreground">{level.label}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">National duty rates for UKTZED and EAEU TN VED are part of the roadmap, not the live EU TARIC/CN coverage.</p>
      </div>
    </section>
  );
}
