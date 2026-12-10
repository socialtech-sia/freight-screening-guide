import { ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { TONE, type ConceptCase } from "./concept-data";
import { ICON } from "./concepts-a";

interface CardProps { c: ConceptCase }

/** 04 — vertical route timeline, each leg checked. */
export function TimelineCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="glass-panel flex h-full flex-col rounded-3xl p-6">
      <p className="font-mono text-lg font-bold tracking-wider text-foreground">{c.code}</p>
      <p className="truncate text-xs text-muted-foreground">{c.product}</p>
      <ol className="mt-6 space-y-0">
        {c.stops.map((s, i) => {
          const isLast = i === c.stops.length - 1;
          return (
            <li key={s} className="relative flex gap-3 pb-5 last:pb-0">
              {!isLast && <span className="absolute left-[11px] top-6 h-full w-px bg-border" />}
              <span className={cn("relative grid size-6 shrink-0 place-items-center rounded-full text-[9px] font-black ring-2", isLast ? cn(t.ring, t.text, "bg-card") : "bg-card text-muted-foreground ring-border")}>{i + 1}</span>
              <div className="min-w-0"><p className="text-sm font-bold text-foreground">{s}</p><p className="text-[11px] text-muted-foreground">{i === 0 ? "Origin · export check" : "Destination · import check"}</p></div>
            </li>
          );
        })}
      </ol>
      <div className={cn("mt-6 flex items-center gap-3 rounded-2xl bg-linear-to-r to-transparent p-4", t.glow)}>
        <Icon className={cn("size-10 shrink-0", t.text)} />
        <div className="min-w-0"><p className="text-lg font-black uppercase tracking-tight text-foreground">{c.label}</p><p className="text-xs text-muted-foreground">{c.hint}</p></div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{c.reason}</p>
      <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-primary">{c.source}<ArrowRight className="size-3.5" /></p>
    </article>
  );
}

/** 05 — large shield hero, minimal text. */
export function ShieldHeroCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="glass-panel relative flex h-full flex-col items-center overflow-hidden rounded-[2rem] px-6 pb-6 pt-10 text-center">
      <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 h-48 bg-linear-to-b to-transparent", t.glow)} />
      <Icon className={cn("relative size-24 drop-shadow-lg", t.text)} />
      <p className="relative mt-4 text-3xl font-black uppercase tracking-tight text-foreground">{c.label}</p>
      <p className="relative mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.direction} · {c.stops.join(" → ")}</p>
      <p className="relative mt-6 font-mono text-base font-bold tracking-wider text-foreground">{c.code}</p>
      <p className="relative text-xs text-muted-foreground">{c.product}</p>
      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-foreground/75">{c.reason}</p>
      <div className="relative mt-6 grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-background/60 px-4 py-3 text-xs">
        <span className="truncate text-left font-semibold text-primary">{c.source}</span>
        <span className="flex items-center gap-1 text-muted-foreground"><FileText className="size-3.5" />PDF</span>
      </div>
    </article>
  );
}
