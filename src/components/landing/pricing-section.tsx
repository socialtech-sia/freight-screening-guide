import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const PLANS = [
  { name: "Free", price: "€0", note: "For occasional checks.", items: ["5 screenings / month", "1 seat", "1 month history"], cta: "Start free", popular: false },
  { name: "Pro", price: "€49", note: "For an active broker desk.", items: ["Unlimited screenings", "2 seats", "12 months history", "500 batch rows/mo", "25 watchlist codes"], cta: "Start free", popular: false },
  { name: "Team", price: "€149", note: "For a small compliance team.", items: ["Unlimited screenings", "5 seats", "24 months history", "5K batch rows/mo", "250 watchlist codes"], cta: "Start free", popular: true },
  { name: "Business", price: "€299", note: "For high-volume operations.", items: ["Unlimited screenings", "15 seats", "Unlimited history", "25K batch rows/mo", "Priority support"], cta: "Start free", popular: false },
];

export function PricingSection(): React.JSX.Element {
  return (
    <section id="pricing" className="relative overflow-hidden bg-surface py-24">
      <div className="pointer-events-none absolute -left-32 top-32 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full bg-success/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Pricing" title="Simple pricing. Serious downside if you skip the check." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.name} className={cn("glass-panel relative flex flex-col rounded-3xl p-8", p.popular && "border-primary/50 shadow-xl")}>
              {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Most popular</span>}
              <h3 className="text-lg font-extrabold text-foreground">{p.name}</h3>
              <p className="mt-4"><span className="text-4xl font-black text-foreground">{p.price}</span><span className="text-muted-foreground">/mo</span></p>
              <p className="mt-2 text-sm text-muted-foreground">{p.note}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.items.map((i) => <li key={i} className="flex items-start gap-2 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{i}</li>)}
              </ul>
              <Link to="/signup" className={cn("mt-8 rounded-full py-3 text-center text-sm font-bold transition-colors", p.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border text-foreground hover:border-primary")}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <div className="glass-panel mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl p-6 text-center sm:p-8 lg:flex-row lg:text-left">
          <p className="max-w-3xl text-base leading-7 text-muted-foreground"><span className="font-bold text-foreground">A lawyer costs €150–300/hour.</span> One confiscation can cost many times more. <span className="font-bold text-primary">CargoScreen starts at €0.</span></p>
          <a href="#features" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/10">Compare all features<ArrowRight className="size-4" /></a>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">Enterprise with custom limits and a dedicated SLA — <a href="https://cargoscreen.eu/contact" className="font-semibold text-primary">contact sales</a>.</p>
      </div>
    </section>
  );
}
