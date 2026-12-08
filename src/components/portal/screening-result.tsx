import { ArrowRight, FileDown, Scale, ShieldAlert } from "lucide-react";
import { countryName, HIGH_RISK, type VerdictStatus } from "@/lib/portal-data";
import { VerdictBadge } from "./verdict-badge";
import { cn } from "@/lib/utils";

const HEADLINE: Record<VerdictStatus, { title: string; text: string; cls: string }> = {
  cleared: { title: "Ship", text: "No prohibitions or licence obligations found on this route.", cls: "from-success/25" },
  review: { title: "Clarify first", text: "Conditions apply on at least one leg. Check end use and paperwork.", cls: "from-warning/30" },
  blocked: { title: "Do not ship", text: "A blocking measure applies on this route.", cls: "from-destructive/25" },
};

interface ScreeningResultProps {
  code: string;
  route: string[];
  status: VerdictStatus;
}

export function ScreeningResult({ code, route, status }: ScreeningResultProps): React.JSX.Element {
  const h = HEADLINE[status];
  const legs = route.slice(1).map((to, i) => ({ from: route[i] ?? "", to }));
  return (
    <div className="space-y-4">
      <div className={cn("glass-panel overflow-hidden rounded-3xl bg-linear-to-br to-transparent p-6", h.cls)}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <p className="font-mono text-sm text-muted-foreground">{code}</p>
            <h3 className="mt-1 text-3xl font-black text-foreground">{h.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
          </div>
          <VerdictBadge status={status} />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {route.map((c, i) => (
            <span key={`${c}-${i}`} className="flex items-center gap-2">
              <span className="rounded-full bg-background/80 px-3 py-1.5 text-sm font-bold text-foreground">{countryName(c)}</span>
              {i < route.length - 1 && <ArrowRight className="size-4 text-muted-foreground" />}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {legs.map((l) => {
          const isRisk = HIGH_RISK.includes(l.to);
          return (
            <div key={`${l.from}-${l.to}`} className="glass-panel rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-foreground">{l.from} → {l.to}</p>
                <VerdictBadge status={isRisk ? status : "cleared"} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{isRisk ? "Reg. (EU) 833/2014, Annex XXIII — export prohibited" : "No measures on this leg"}</p>
            </div>
          );
        })}
      </div>
      {status !== "cleared" && (
        <div className="glass-panel rounded-2xl p-4 text-sm">
          <p className="flex items-center gap-2 font-bold text-foreground"><ShieldAlert className="size-4 text-destructive" />Why</p>
          <p className="mt-1 text-muted-foreground">Dual-use control (Reg. (EU) 2021/821) and circumvention risk for the destination. Source: EUR-Lex, TARIC data 8 Dec 2026.</p>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background"><FileDown className="size-4" />Download PDF report</button>
        <button type="button" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-bold text-foreground"><Scale className="size-4" />Open source regulation</button>
      </div>
    </div>
  );
}
