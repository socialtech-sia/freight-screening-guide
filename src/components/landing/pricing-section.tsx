import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ClearIcon } from "@/components/verdict-icons";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

const PLANS = [
  { name: "Free", price: "€0", note: "For occasional checks.", items: ["5 screenings / month", "1 seat", "1 month history"], cta: "Start free", popular: false },
  { name: "Pro", price: "€49", note: "For an active broker desk.", items: ["Unlimited screenings", "2 seats", "12 months history", "500 batch rows/mo", "25 watchlist codes"], cta: "Start free", popular: false },
  { name: "Team", price: "€149", note: "For a small compliance team.", items: ["Unlimited screenings", "5 seats", "24 months history", "5K batch rows/mo", "250 watchlist codes", "API access"], cta: "Start free", popular: true },
  { name: "Business", price: "€299", note: "For high-volume operations.", items: ["Unlimited screenings", "15 seats", "Unlimited history", "25K batch rows/mo", "Priority support", "API access"], cta: "Start free", popular: false },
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
            <article key={p.name} className={cn("glass-panel relative flex min-w-0 flex-col rounded-[2rem] p-6", p.popular && "border-primary/50 shadow-xl shadow-primary/10")}>
              {p.popular && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">Most popular</span>}
              <div className={cn("relative overflow-hidden rounded-2xl border p-5", p.popular ? "border-background/10 bg-foreground text-background" : "border-border bg-surface/70 text-foreground")}>
                <ClearIcon aria-hidden className={cn("absolute -right-2 -top-2 size-24", p.popular ? "text-background/5" : "text-primary/5")} />
                <div className="relative">
                  <p className={cn("text-[8px] font-bold uppercase tracking-[0.18em]", p.popular ? "text-background/50" : "text-muted-foreground")}>CargoScreen / {p.name}</p>
                  <h3 className="mt-3 text-xl font-extrabold">{p.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1"><span className="text-4xl font-black tracking-tight">{p.price}</span><span className={cn("text-xs", p.popular ? "text-background/50" : "text-muted-foreground")}>/mo</span></p>
                  <p className={cn("mt-3 min-h-10 text-xs leading-5", p.popular ? "text-background/60" : "text-muted-foreground")}>{p.note}</p>
                </div>
              </div>
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Included in {p.name}</p>
              <ul className="mt-3 flex-1 divide-y divide-border/70">
                {p.items.map((item) => <li key={item} className="flex items-center gap-2.5 py-3 text-xs font-medium leading-5 text-foreground"><span className="grid size-7 shrink-0 place-items-center rounded-lg border border-primary/15 bg-primary/5"><ClearIcon className="size-5 text-primary" /></span><span>{item}</span></li>)}
              </ul>
              <Link to="/signup" className={cn("mt-6 flex items-center justify-center gap-2 rounded-full py-3 text-center text-sm font-bold transition-colors", p.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border text-foreground hover:border-primary hover:bg-primary/5")}>{p.cta}<ArrowRight className="size-3.5" /></Link>
            </article>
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
