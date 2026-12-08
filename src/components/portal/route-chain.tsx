import { ArrowRight, Ban, CircleAlert, CircleCheck } from "lucide-react";
import { countryName, type VerdictStatus } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

const TONE: Record<VerdictStatus, { cls: string; Icon: typeof Ban }> = {
  cleared: { cls: "border-success/30 bg-success/10", Icon: CircleCheck },
  review: { cls: "border-warning/50 bg-warning/15", Icon: CircleAlert },
  blocked: { cls: "border-destructive/30 bg-destructive/10", Icon: Ban },
};
const ICON_CLS: Record<VerdictStatus, string> = { cleared: "text-success", review: "text-warning", blocked: "text-destructive" };

export interface ChainStop {
  country: string;
  label: string;
  status?: VerdictStatus;
}

interface RouteChainProps {
  stops: ChainStop[];
}

export function RouteChain({ stops }: RouteChainProps): React.JSX.Element {
  return (
    <ol className="flex flex-wrap items-center gap-2" aria-label="Route">
      {stops.map((s, i) => {
        const tone = s.status ? TONE[s.status] : null;
        return (
          <li key={`${s.country}-${i}`} className="flex items-center gap-2">
            <span className={cn("flex items-center gap-2 rounded-2xl border px-3 py-2", tone ? tone.cls : "border-border bg-background/80")}>
              {tone && s.status && <tone.Icon className={cn("size-4 shrink-0", ICON_CLS[s.status])} />}
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</span>
                <span className="block text-sm font-bold text-foreground">{s.country ? countryName(s.country) : "—"}</span>
              </span>
            </span>
            {i < stops.length - 1 && <ArrowRight className="size-4 shrink-0 text-muted-foreground" />}
          </li>
        );
      })}
    </ol>
  );
}
