import { CircleCheck, CircleAlert, Ban } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VerdictStatus } from "@/lib/portal-data";

const MAP: Record<VerdictStatus, { label: string; cls: string; Icon: typeof Ban }> = {
  cleared: { label: "Permitted", cls: "bg-success/12 text-success border-success/25", Icon: CircleCheck },
  review: { label: "Clarify", cls: "bg-warning/15 text-foreground border-warning/40", Icon: CircleAlert },
  blocked: { label: "Prohibited", cls: "bg-destructive/10 text-destructive border-destructive/25", Icon: Ban },
};

interface VerdictBadgeProps {
  status: VerdictStatus;
}

export function VerdictBadge({ status }: VerdictBadgeProps): React.JSX.Element {
  const v = MAP[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-bold", v.cls)}>
      <v.Icon className="size-3.5" />{v.label}
    </span>
  );
}
