import { Check, FileDown } from "lucide-react";
import { GlassCard } from "./glass-card";
import { INVOICES } from "@/lib/portal-data";

const PLAN_FEATURES = ["Unlimited screenings", "5 seats", "Smart check & batch", "Watchlist alerts", "PDF audit trail"];

export function BillingPanel(): React.JSX.Element {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="glass-panel glass-ink relative overflow-hidden rounded-3xl p-7 text-background">
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-primary/30 blur-3xl" />
        <p className="relative text-xs font-bold uppercase tracking-widest text-primary">Current plan</p>
        <p className="relative mt-2 text-4xl font-black">Team <span className="text-xl font-semibold text-background/60">€149 / month</span></p>
        <p className="relative mt-1 text-sm text-background/60">Renews 1 Jan 2027</p>
        <ul className="relative mt-6 space-y-2">
          {PLAN_FEATURES.map((f) => <li key={f} className="flex items-center gap-2 text-sm"><Check className="size-4 text-primary" />{f}</li>)}
        </ul>
        <div className="relative mt-7 flex flex-wrap gap-2">
          <button type="button" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Upgrade to Business</button>
          <button type="button" className="rounded-full border border-background/20 px-5 py-2.5 text-sm font-bold">Manage payment</button>
        </div>
      </div>
      <GlassCard title="Invoices">
        <ul className="divide-y divide-border">
          {INVOICES.map((i) => (
            <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 py-3">
              <div className="min-w-0"><p className="font-semibold text-foreground">{i.id}</p><p className="text-xs text-muted-foreground">{i.date}</p></div>
              <span className="rounded-full bg-success/12 px-2.5 py-1 text-xs font-bold text-success">{i.status}</span>
              <span className="flex items-center gap-3 font-bold text-foreground">{i.amount}<button type="button" aria-label={`Download ${i.id}`} className="grid size-8 place-items-center rounded-full bg-muted"><FileDown className="size-4" /></button></span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">Billed to social.tech SIA · VAT LV40203514705</p>
      </GlassCard>
    </div>
  );
}
