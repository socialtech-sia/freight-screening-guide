import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, cardRows, type PlanCode } from "@/content/plans";
import { useDict, useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LLink } from "./llink";

export function BillingToggle({ annual, onChange, labels }: { annual: boolean; onChange: (v: boolean) => void; labels: { monthly: string; annual: string } }): React.JSX.Element {
  const p = useDict().common.plans;
  const btn = (on: boolean) => cn("rounded-full px-5 py-2 text-sm font-bold transition-colors", on ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground");
  return (
    <div className="flex flex-col items-center gap-2">
      <div role="group" aria-label={p.ariaBilling} className="inline-flex rounded-full border border-border bg-background p-1">
        <button type="button" aria-pressed={!annual} className={btn(!annual)} onClick={() => onChange(false)}>{labels.monthly}</button>
        <button type="button" aria-pressed={annual} className={btn(annual)} onClick={() => onChange(true)}>
          {labels.annual} <span className={cn("ml-1 rounded-full px-1.5 py-0.5 text-[10px]", annual ? "bg-primary-foreground/20" : "bg-accent text-accent-foreground")}>{p.annualBadge}</span>
        </button>
      </div>
      <p className="text-xs text-muted-foreground">{p.annualDiscountNote}</p>
    </div>
  );
}

/** The five plan cards with the monthly/annual switch. `only` narrows to one recommended plan. */
export function PricingCards({ only, labels }: { only?: PlanCode; labels: { monthly: string; annual: string } }): React.JSX.Element {
  const d = useDict();
  const locale = useLocale();
  const p = d.common.plans;
  const [annual, setAnnual] = useState(false);
  const plans = only ? PLANS.filter((x) => x.code === only) : PLANS;
  const eur = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  return (
    <div>
      <BillingToggle annual={annual} onChange={setAnnual} labels={labels} />
      <ul className={cn("mt-10 grid gap-5", only ? "mx-auto max-w-sm" : "sm:grid-cols-2 lg:grid-cols-5")}>
        {plans.map((plan) => {
          const monthly = plan.priceMonthlyEur;
          const price = monthly === null ? null : annual ? plan.priceAnnualEur! : monthly;
          return (
            <li key={plan.code} className={cn("relative flex flex-col rounded-3xl p-6", plan.highlight ? "bg-foreground text-background shadow-2xl lg:-my-3 lg:py-9" : "glass-panel")}>
              {plan.highlight && <p className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">{p.mostPopular}</p>}
              <h3 className="text-xl font-extrabold">{p.names[plan.code]}</h3>
              <p className={cn("mt-1 min-h-10 text-sm", plan.highlight ? "text-background/70" : "text-muted-foreground")}>{p.taglines[plan.code]}</p>
              <p className="mt-5">
                {price === null ? <span className="text-3xl font-extrabold">{p.custom}</span> : (
                  <><span className="text-4xl font-extrabold">{eur(price)}</span><span className={cn("text-sm", plan.highlight ? "text-background/70" : "text-muted-foreground")}>{annual ? p.perYear : p.perMonth}</span></>
                )}
              </p>
              {annual && monthly ? <p className={cn("mt-1 text-xs", plan.highlight ? "text-background/70" : "text-muted-foreground")}>{p.billedAnnually.replace("{price}", eur(Math.round(plan.priceAnnualEur! / 12)))}</p> : <p className="mt-1 text-xs">&nbsp;</p>}
              <LLink to={plan.ctaHref} className={cn("mt-6 inline-flex justify-center rounded-full px-5 py-3 text-sm font-bold", plan.highlight ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border hover:border-primary")}>
                {p.ctas[plan.ctaKind]}
              </LLink>
              <dl className="mt-6 space-y-2.5 text-sm">
                {cardRows(plan, p, locale).map((r) => (
                  <div key={r.label} className="flex items-start justify-between gap-3">
                    <dt className={cn("flex items-center gap-1.5", plan.highlight ? "text-background/75" : "text-muted-foreground")}>
                      <Check className="size-3.5 shrink-0 text-primary" aria-hidden />{r.label}
                      {r.coming && <span className="rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground">{p.comingBadge}</span>}
                    </dt>
                    <dd className="text-right font-bold">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
