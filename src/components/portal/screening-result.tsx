import { Link } from "@tanstack/react-router";
import { Bell, ExternalLink, FileDown, ListChecks, RotateCcw, Scale } from "lucide-react";
import type { VerdictStatus } from "@/lib/portal-data";
import { codeDescription, explainScreening } from "@/lib/screening-engine";
import { VerdictBadge } from "./verdict-badge";
import { RouteChain } from "./route-chain";
import { cn } from "@/lib/utils";

const HEADLINE: Record<VerdictStatus, { title: string; cls: string }> = {
  cleared: { title: "Ship", cls: "from-success/25" },
  review: { title: "Clarify first", cls: "from-warning/30" },
  blocked: { title: "Do not ship", cls: "from-destructive/25" },
};
const ROLE = { origin: "Origin", transit: "Transit", destination: "Destination" } as const;

interface ScreeningResultProps {
  code: string;
  route: string[];
  status?: VerdictStatus;
  onRetry?: () => void;
}

export function ScreeningResult({ code, route, onRetry }: ScreeningResultProps): React.JSX.Element {
  const ex = explainScreening(route);
  const h = HEADLINE[ex.status];
  return (
    <div className="space-y-4" data-testid="screening-result">
      <div className={cn("glass-panel overflow-hidden rounded-3xl bg-linear-to-br to-transparent p-6", h.cls)}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <p className="font-mono text-sm text-muted-foreground">{code} · {codeDescription(code) ?? "Unlisted code"}</p>
            <h3 className="mt-1 text-3xl font-black text-foreground">{h.title}</h3>
            <p className="mt-2 text-sm text-foreground/80">{ex.summary}</p>
          </div>
          <VerdictBadge status={ex.status} />
        </div>
        <div className="mt-5"><RouteChain stops={ex.legs.map((l) => ({ country: l.country, label: ROLE[l.role], status: l.status }))} /></div>
      </div>

      <section className="glass-panel rounded-3xl p-5">
        <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Check by country</h4>
        <ul className="mt-3 divide-y divide-border">
          {ex.legs.map((l, i) => (
            <li key={`${l.country}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground">{ROLE[l.role]} · {l.country}</p>
                <p className="text-xs text-muted-foreground">{l.reason}</p>
              </div>
              <VerdictBadge status={l.status} />
            </li>
          ))}
        </ul>
      </section>

      {ex.rules.length > 0 && (
        <section className="glass-panel rounded-3xl p-5">
          <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"><Scale className="size-4 text-primary" />Why — rules that apply</h4>
          <ul className="mt-3 space-y-2">
            {ex.rules.map((r) => (
              <li key={r.id} className="rounded-2xl border border-border bg-background/60 p-3">
                <p className="text-sm font-bold text-foreground">{r.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{r.reference} · in force since {r.effective}</p>
                <a href={r.url} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">Open source<ExternalLink className="size-3" /></a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="glass-panel rounded-3xl p-5">
        <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"><ListChecks className="size-4 text-primary" />What to do next</h4>
        <ol className="mt-3 space-y-2">
          {ex.actions.map((a, i) => (
            <li key={a} className="flex gap-3 text-sm text-foreground">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-black text-primary">{i + 1}</span>{a}
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background"><FileDown className="size-4" />Download PDF report</button>
        <Link to="/app/watchlist" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-bold text-foreground"><Bell className="size-4" />Add to Watchlist</Link>
        {onRetry && <button type="button" onClick={onRetry} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-bold text-foreground"><RotateCcw className="size-4" />Try another route</button>}
      </div>
    </div>
  );
}
