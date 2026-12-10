import { ArrowRight, FileText } from "lucide-react";
import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import { VerdictBadge } from "@/components/portal/verdict-badge";
import { LogoSymbol } from "@/components/logo-symbol";
import { cn } from "@/lib/utils";
import type { VerdictStatus } from "@/lib/portal-data";
import { TONE, type ConceptCase } from "./concept-data";

export const ICON: Record<VerdictStatus, typeof BlockIcon> = { blocked: BlockIcon, review: ReviewIcon, cleared: ClearIcon };

interface CardProps { c: ConceptCase }

/** 01 — neutral glass, verdict only in the shield and one badge. */
export function NeutralGlassCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  return (
    <article className="glass-panel flex h-full flex-col rounded-3xl p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-muted-foreground">{c.id}</span>
        <VerdictBadge status={c.status} />
      </div>
      <div className="mt-6 flex items-center gap-4">
        <Icon className={cn("size-12 shrink-0", TONE[c.status].text)} />
        <div className="min-w-0"><p className="truncate text-2xl font-black tracking-tight text-foreground">{c.label}</p><p className="text-xs text-muted-foreground">{c.hint}</p></div>
      </div>
      <p className="mt-6 font-mono text-lg font-bold tracking-wider text-foreground">{c.code}</p>
      <p className="text-xs text-muted-foreground">{c.product}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{c.reason}</p>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs">
        <span className="truncate font-semibold text-primary">{c.source}</span>
        <span className="flex shrink-0 items-center gap-1 text-muted-foreground"><FileText className="size-3.5" />PDF</span>
      </div>
    </article>
  );
}

/** 02 — dark graphite glass like the route map section. */
export function DarkGlassCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="route-concept-bg relative flex h-full flex-col overflow-hidden rounded-3xl border border-background/10 p-6 text-background shadow-2xl">
      <div aria-hidden className={cn("pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-40 blur-3xl", t.bg)} />
      <div className="relative flex items-center gap-4">
        <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl bg-background/8 ring-1", t.ring, t.text)}><Icon className="size-9" /></span>
        <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-background/45">{c.direction} · {c.id}</p><p className="mt-1 truncate text-xl font-black uppercase tracking-tight">{c.label}</p></div>
      </div>
      <div className="relative mt-6 flex items-center gap-2 text-xs font-bold">
        {c.stops.map((s, i) => <span key={s} className="flex items-center gap-2">{i > 0 && <span className={cn("h-px w-10", t.bg)} />}<span className="rounded-full border border-background/15 bg-background/8 px-3 py-1">{s}</span></span>)}
      </div>
      <div className="relative mt-5 rounded-2xl border border-background/10 bg-background/5 p-4 backdrop-blur-xl">
        <p className="font-mono text-base font-bold tracking-wider">{c.code}</p>
        <p className="mt-0.5 truncate text-xs text-background/50">{c.product}</p>
      </div>
      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-background/65">{c.reason}</p>
      <p className="relative mt-5 flex items-center gap-1.5 border-t border-background/10 pt-4 text-xs font-semibold text-route-signal">{c.source}<ArrowRight className="size-3.5" /></p>
    </article>
  );
}

/** 03 — printed report slip with a rotated stamp. */
export function ReportSlipCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="relative flex h-full flex-col rounded-md border border-border bg-card p-6 shadow-[0_30px_60px_-35px_color-mix(in_oklab,var(--foreground)_45%,transparent)]">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="flex items-center gap-2 text-xs font-bold text-foreground"><LogoSymbol className="size-5" />CargoScreen</span>
        <span className="font-mono text-[10px] text-muted-foreground">{c.id} · {c.report}</span>
      </div>
      <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-xs">
        <dt className="text-muted-foreground">Code</dt><dd className="font-mono font-bold text-foreground">{c.code}</dd>
        <dt className="text-muted-foreground">Goods</dt><dd className="truncate text-foreground">{c.product}</dd>
        <dt className="text-muted-foreground">Route</dt><dd className="font-bold text-foreground">{c.direction} · {c.stops.join(" → ")}</dd>
        <dt className="text-muted-foreground">Basis</dt><dd className="text-primary">{c.source}</dd>
      </dl>
      <p className="mt-5 flex-1 text-sm leading-relaxed text-foreground/80">{c.reason}</p>
      <div className={cn("mt-6 inline-flex -rotate-3 items-center gap-2 self-end rounded-lg border-2 px-3 py-1.5", t.border, t.text)}>
        <Icon className="size-6" /><span className="text-sm font-black uppercase tracking-widest">{c.label}</span>
      </div>
    </article>
  );
}
