import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import { cn } from "@/lib/utils";
import type { VerdictStatus } from "@/lib/portal-data";

const MAP: Record<VerdictStatus, { label: string; cls: string; Icon: typeof BlockIcon }> = {
  cleared: { label: "Permitted", cls: "bg-verdict-positive/18 text-verdict-positive border-verdict-positive/35", Icon: ClearIcon },
  review: { label: "Clarify", cls: "bg-verdict-caution/25 text-verdict-caution-foreground border-verdict-caution/50", Icon: ReviewIcon },
  blocked: { label: "Prohibited", cls: "bg-verdict-negative/15 text-verdict-negative border-verdict-negative/35", Icon: BlockIcon },
};

interface VerdictBadgeProps {
  status: VerdictStatus;
}

export function VerdictBadge({ status }: VerdictBadgeProps): React.JSX.Element {
  const v = MAP[status];
  return (
    <span className={cn("inline-grid h-8 w-32 shrink-0 grid-cols-[20px_minmax(0,1fr)] items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-left text-xs font-bold shadow-xs", v.cls)}>
      <v.Icon className="size-5 shrink-0" />{v.label}
    </span>
  );
}
