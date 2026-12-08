import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  steps: string[];
  current: number;
  onSelect: (index: number) => void;
}

export function StepIndicator({ steps, current, onSelect }: StepIndicatorProps): React.JSX.Element {
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label="Screening steps">
      {steps.map((s, i) => {
        const isDone = i < current;
        return (
          <li key={s}>
            <button type="button" disabled={i > current} onClick={() => onSelect(i)} aria-current={i === current ? "step" : undefined}
              className="group w-full text-left disabled:cursor-default">
              <span className={cn("block h-1.5 rounded-full transition", i <= current ? "bg-primary" : "bg-muted")} />
              <span className="mt-2 flex items-center gap-1.5 text-xs font-bold">
                <span className={cn("grid size-5 shrink-0 place-items-center rounded-full text-[10px]", isDone ? "bg-primary text-primary-foreground" : i === current ? "bg-foreground text-background" : "bg-muted text-muted-foreground")}>
                  {isDone ? <Check className="size-3" /> : i + 1}
                </span>
                <span className={cn("truncate", i === current ? "text-foreground" : "text-muted-foreground")}>{s}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
