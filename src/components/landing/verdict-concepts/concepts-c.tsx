import { ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { TONE, type ConceptCase } from "./concept-data";
import { ICON } from "./concepts-a";

interface CardProps {
  c: ConceptCase;
}

/** Blurred verdict-colour blobs so a frosted panel has something to blur. */
export function GlassBackdrop(): React.JSX.Element {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <span className="absolute left-0 top-10 size-64 rounded-full bg-verdict-positive/30 blur-3xl" />
      <span className="absolute left-1/2 top-24 size-72 -translate-x-1/2 rounded-full bg-verdict-caution/30 blur-3xl" />
      <span className="absolute bottom-10 right-0 size-64 rounded-full bg-verdict-negative/30 blur-3xl" />
    </div>
  );
}

/** 06 — the current coloured verdict cards, rebuilt as real frosted glass. */
export function ColourGlassCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="glass-panel-soft relative flex h-full flex-col overflow-hidden rounded-3xl">
      <div aria-hidden className={cn("pointer-events-none absolute inset-0 bg-linear-to-b to-transparent", t.glow)} />
      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-background/90 to-transparent" />
      <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 px-6 pt-6">
        <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl bg-background/45 ring-1 backdrop-blur-md", t.ring, t.text)}>
          <Icon className="size-9" />
        </span>
        <div className="min-w-0">
          <p className={cn("truncate text-xl font-black uppercase tracking-tight", t.text, c.status === "review" && "text-verdict-caution-foreground")}>{c.label}</p>
          <p className="truncate text-xs font-semibold text-muted-foreground">{c.hint}</p>
        </div>
      </div>
      <div className="relative mt-4 flex items-center gap-2 px-6">
        <span className="rounded-full bg-foreground/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-background">{c.direction}</span>
        {c.stops.map((s, i) => (
          <span key={s} className="inline-flex items-center gap-2">
            {i > 0 && <ArrowRight className="size-3.5 text-muted-foreground" />}
            <span className="rounded-lg border border-background/70 bg-background/50 px-2 py-0.5 font-mono text-xs font-bold text-foreground backdrop-blur-md">{s}</span>
          </span>
        ))}
      </div>
      <div className="relative mx-6 mt-4 rounded-2xl border border-background/70 bg-background/45 px-4 py-3 backdrop-blur-md">
        <p className="font-mono text-base font-bold tracking-wider text-foreground">{c.code}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{c.product}</p>
      </div>
      <p className="relative mt-4 flex-1 px-6 text-sm leading-relaxed text-foreground/85">{c.reason}</p>
      <div className="relative mx-6 mb-5 mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs">
        <span className="min-w-0 truncate font-semibold text-primary">{c.source}</span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-muted-foreground"><FileText className="size-3.5" />PDF</span>
      </div>
    </article>
  );
}

/** 07 — concept 05 (shield first) with the same frosted-glass treatment. */
export function ShieldGlassCard({ c }: CardProps): React.JSX.Element {
  const Icon = ICON[c.status];
  const t = TONE[c.status];
  return (
    <article className="glass-panel-soft relative flex h-full flex-col items-center overflow-hidden rounded-[2rem] px-6 pb-6 pt-10 text-center">
      <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 -top-16 h-56 bg-linear-to-b to-transparent", t.glow)} />
      <div aria-hidden className={cn("pointer-events-none absolute left-1/2 top-4 size-40 -translate-x-1/2 rounded-full opacity-45 blur-3xl", t.bg)} />
      <span className={cn("relative grid size-28 place-items-center rounded-full bg-background/45 ring-1 backdrop-blur-md", t.ring)}>
        <Icon className={cn("size-16", t.text)} />
      </span>
      <p className={cn("relative mt-5 text-3xl font-black uppercase tracking-tight", t.text, c.status === "review" && "text-verdict-caution-foreground")}>{c.label}</p>
      <p className="relative mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.direction} · {c.stops.join(" → ")}</p>
      <p className="relative mt-6 font-mono text-base font-bold tracking-wider text-foreground">{c.code}</p>
      <p className="relative text-xs text-muted-foreground">{c.product}</p>
      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-foreground/80">{c.reason}</p>
      <div className="relative mt-6 grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-background/70 bg-background/45 px-4 py-3 text-xs backdrop-blur-md">
        <span className="truncate text-left font-semibold text-primary">{c.source}</span>
        <span className="flex items-center gap-1 text-muted-foreground"><FileText className="size-3.5" />PDF</span>
      </div>
    </article>
  );
}
