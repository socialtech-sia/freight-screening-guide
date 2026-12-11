import { Boxes, Database, MapPinned } from "lucide-react";
import { SectionHeading } from "./section-heading";

const SYSTEMS = [
  {
    Icon: Database,
    name: "EU TARIC / CN",
    status: "Live",
    text: "The live nomenclature for EU commodity codes, customs measures and per-leg screening.",
    isLive: true,
  },
  {
    Icon: MapPinned,
    name: "UKTZED",
    status: "Roadmap",
    text: "Ukrainian commodity-code coverage is planned. National duty rates will follow in a later stage.",
    isLive: false,
  },
  {
    Icon: Boxes,
    name: "EAEU TN VED",
    status: "Roadmap",
    text: "EAEU commodity-code coverage is planned. National duty rates will follow in a later stage.",
    isLive: false,
  },
];

export function NomenclatureSection(): React.JSX.Element {
  return (
    <section id="nomenclatures" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute -right-24 top-20 size-80 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Nomenclatures" title="Your code. Your system." text="One screening workflow, with current coverage and future plans stated clearly." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SYSTEMS.map((system) => (
            <article key={system.name} className="glass-panel flex flex-col rounded-3xl p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><system.Icon className="size-6" /></div>
                <span className={system.isLive ? "rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary" : "rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground"}>{system.status}</span>
              </div>
              <h3 className="mt-7 text-xl font-extrabold text-foreground">{system.name}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{system.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">National duty rates for UKTZED and EAEU TN VED are part of the roadmap, not the live EU TARIC/CN coverage.</p>
      </div>
    </section>
  );
}
