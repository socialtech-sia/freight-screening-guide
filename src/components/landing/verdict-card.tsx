import { CheckCircle2, AlertTriangle, XCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export type Verdict = "clear" | "review" | "block";

export interface VerdictCardProps {
  direction: string;
  route: string;
  verdict: Verdict;
  reason: string;
  source: string;
  className?: string;
}

const VERDICT_META: Record<Verdict, { label: string; cls: string; Icon: typeof CheckCircle2 }> = {
  clear: { label: "Clear to ship", cls: "bg-success/15 text-success", Icon: CheckCircle2 },
  review: { label: "Review required", cls: "bg-warning/20 text-foreground", Icon: AlertTriangle },
  block: { label: "Do not ship", cls: "bg-destructive/15 text-destructive", Icon: XCircle },
};

export function VerdictCard({ direction, route, verdict, reason, source, className }: VerdictCardProps): React.JSX.Element {
  const meta = VERDICT_META[verdict];
  return (
    <div className={cn("rounded-3xl border border-border bg-card p-6 shadow-[0_20px_60px_-20px_color-mix(in_oklab,var(--foreground)_25%,transparent)]", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{direction} · {route}</span>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase", meta.cls)}>
          <meta.Icon className="size-3.5" />
          {meta.label}
        </span>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-foreground">{reason}</p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
        <span className="min-w-0 truncate text-primary">{source}</span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-muted-foreground"><FileText className="size-3.5" />PDF report</span>
      </div>
    </div>
  );
}
