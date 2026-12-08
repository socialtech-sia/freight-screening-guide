import { Search, Route, FileCheck2 } from "lucide-react";
import { SectionHeading } from "./section-heading";

const STEPS = [
  { Icon: Search, title: "Enter code and route", text: "A TARIC, UKTZED or TN VED code — or a product description — plus origin, transit and destination." },
  { Icon: Route, title: "Get a per-leg verdict", text: "Export, every transit leg and import — each checked against its own layer of rules. You see exactly where the problem is." },
  { Icon: FileCheck2, title: "Keep the proof", text: "Every verdict comes with the source regulation and a dated PDF snapshot — what the rule said on the day of shipment." },
];

const STATS = [
  { value: "66,565", label: "Commodity codes" },
  { value: "785,867", label: "Customs measures tracked" },
  { value: "13", label: "Denied-party lists" },
  { value: "Daily", label: "TARIC updates" },
];

export function HowSection(): React.JSX.Element {
  return (
    <section id="how" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="How it works" title="Three steps, five seconds" text="A defensible record on the day of shipment." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.title} className="rounded-3xl bg-surface p-8">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><s.Icon className="size-7" /></div>
              <p className="mt-6 text-sm font-bold text-primary">Step {i + 1}</p>
              <h3 className="mt-1 text-xl font-extrabold text-foreground">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-foreground p-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-black text-primary">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-background/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
