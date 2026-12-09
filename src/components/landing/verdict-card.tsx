import { ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockIcon, ClearIcon, ReviewIcon } from "./verdict-icons";

export type Verdict = "clear" | "review" | "block";

export interface VerdictCardProps {
  direction: string;
  route: string;
  verdict: Verdict;
  reason: string;
  source: string;
  code?: string;
  product?: string;
  className?: string;
}

interface VerdictMeta {
  label: string;
  hint: string;
  text: string;
  tile: string;
  glow: string;
  bar: string;
  Icon: typeof ClearIcon;
}

const VERDICT_META: Record<Verdict, VerdictMeta> = {
  clear: { label: "Clear to ship", hint: "No measures on any leg", text: "text-success", tile: "bg-success/15 ring-success/30", glow: "from-success/20", bar: "bg-success", Icon: ClearIcon },
  review: { label: "Review", hint: "Conditions to confirm", text: "text-warning", tile: "bg-warning/20 ring-warning/40", glow: "from-warning/25", bar: "bg-warning", Icon: ReviewIcon },
  block: { label: "Do not ship", hint: "Prohibited on this route", text: "text-destructive", tile: "bg-destructive/12 ring-destructive/30", glow: "from-destructive/20", bar: "bg-destructive", Icon: BlockIcon },
};

export function VerdictCard({ direction, route, verdict, reason, source, code, product, className }: VerdictCardProps): React.JSX.Element {
  const meta = VERDICT_META[verdict];
  const stops = route.split("→").map((s) => s.trim());
  return (
    <div className={cn("relative flex h-full flex-col overflow-hidden rounded-3xl border border-background/70 bg-card/45 shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--foreground)_35%,transparent),inset_0_1px_0_0_color-mix(in_oklab,var(--background)_90%,transparent)] backdrop-blur-2xl", className)}>
      <div className={cn("bg-linear-to-b to-transparent px-6 pb-4 pt-6", meta.glow)}>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl ring-1", meta.tile, meta.text)}>
            <meta.Icon className="size-9" />
          </span>
          <div className="min-w-0">
            <p className={cn("truncate text-xl font-black uppercase tracking-tight", meta.text, verdict === "review" && "text-foreground")}>{meta.label}</p>
            <p className="truncate text-xs font-semibold text-muted-foreground">{meta.hint}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-background">{direction}</span>
          {stops.map((s, i) => (
            <span key={`${s}-${i}`} className="inline-flex items-center gap-2">
              {i > 0 && <ArrowRight className="size-3.5 text-muted-foreground" />}
              <span className="rounded-lg border border-border bg-background/80 px-2 py-0.5 font-mono text-xs font-bold text-foreground">{s}</span>
            </span>
          ))}
        </div>
      </div>
      {code && (
        <div className="mx-6 mb-4 rounded-2xl border border-background/70 bg-background/55 px-4 py-3 backdrop-blur-md">
          <p className="font-mono text-base font-bold tracking-wider text-foreground">{code}</p>
          {product && <p className="mt-0.5 truncate text-xs text-muted-foreground">{product}</p>}
        </div>
      )}
      <p className="flex-1 px-6 text-sm leading-relaxed text-foreground/85">{reason}</p>
      <div className="mx-6 mb-5 mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
        <span className="min-w-0 truncate font-semibold text-primary">{source}</span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-muted-foreground"><FileText className="size-3.5" />PDF</span>
      </div>
    </div>
  );
}
