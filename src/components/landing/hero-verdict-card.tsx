import { ArrowUpRight, Check, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockIcon } from "./verdict-icons";

const LEGS = [
  { code: "DE", role: "Origin", ok: true },
  { code: "PL", role: "Transit", ok: true },
  { code: "KG", role: "Destination", ok: false },
];

interface HeroVerdictCardProps {
  className?: string;
}

/** Compact, glassy verdict summary floating over the hero photo. */
export function HeroVerdictCard({ className }: HeroVerdictCardProps): React.JSX.Element {
  return (
    <article className={cn("overflow-hidden rounded-3xl border border-background/25 bg-foreground/45 bg-linear-to-br from-background/15 via-transparent to-background/5 text-background shadow-[0_30px_70px_-25px_color-mix(in_oklab,var(--foreground)_55%,transparent)] backdrop-blur-2xl", className)}>
      <div className="flex items-center gap-4 p-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-destructive/20 text-destructive ring-1 ring-destructive/40">
          <BlockIcon className="size-7" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/55">CS-2481 · 8457 10 90</p>
          <p className="mt-0.5 text-xl font-black uppercase leading-none tracking-tight">Do not ship</p>
          <p className="mt-1 truncate text-xs text-background/65">CNC machining centre · dual-use item</p>
        </div>
        <span className="hidden shrink-0 rounded-full border border-destructive/45 bg-destructive/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-background backdrop-blur-md sm:block">Blocked</span>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2 border-y border-background/10 bg-background/5 px-5 py-4">
        {LEGS.map((leg, i) => (
          <div key={leg.code} className="contents">
            {i > 0 && <span className={cn("h-px w-full", leg.ok ? "bg-success/60" : "bg-linear-to-r from-success/60 to-destructive")} />}
            <div className="flex flex-col items-center gap-1">
              <span className={cn("grid size-9 place-items-center rounded-full text-xs font-black ring-2", leg.ok ? "bg-success/15 text-background ring-success/70" : "bg-destructive/20 text-background ring-destructive")}>{leg.code}</span>
              <span className="flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-background/55">
                {leg.ok ? <Check className="size-2.5 text-success" /> : <X className="size-2.5 text-destructive" />}{leg.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-3.5 text-xs">
        <span className="flex min-w-0 items-center gap-1.5 font-semibold text-primary"><span className="truncate">Reg. (EU) 833/2014 · Art. 12g</span><ArrowUpRight className="size-3.5 shrink-0" /></span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-background/10 px-2.5 py-1 font-bold text-background/80"><FileText className="size-3.5" />PDF</span>
      </div>
    </article>
  );
}
