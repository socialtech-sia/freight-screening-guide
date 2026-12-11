import { BriefcaseBusiness, PanelsTopLeft, Sheet, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./section-heading";

const OPTIONS = [
  {
    Icon: PanelsTopLeft,
    title: "Tariff portals",
    text: "Show duties, but leave sanctions and the route itself out of the answer.",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Consultants",
    text: "Precise, but €150–300/hour and days of waiting — without an automatic audit trail.",
  },
  {
    Icon: Sheet,
    title: "Excel",
    text: "Manual updates, avoidable errors and no direct links to the legal basis.",
  },
  {
    Icon: ShieldCheck,
    title: "CargoScreen",
    text: "A per-leg verdict, the regulation and dated proof — in seconds.",
    isCargoScreen: true,
  },
];

export function ComparisonSection(): React.JSX.Element {
  return (
    <section id="comparison" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading title="Why not the tools you already use?" text="A code, a duty rate or a spreadsheet alone cannot answer whether this shipment can move." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {OPTIONS.map((option) => (
            <article key={option.title} className={option.isCargoScreen ? "glass-panel rounded-3xl border-primary/50 p-8 shadow-xl" : "glass-panel rounded-3xl p-8"}>
              <div className={option.isCargoScreen ? "flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground" : "flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground"}>
                <option.Icon className="size-6" />
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-foreground">{option.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{option.text}</p>
              {option.isCargoScreen && <p className="mt-5 text-xs font-bold uppercase tracking-wider text-primary">Verdict · legal basis · proof</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
