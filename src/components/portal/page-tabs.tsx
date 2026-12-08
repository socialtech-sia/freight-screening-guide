import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  Icon: LucideIcon;
}

interface PageTabsProps<T extends string> {
  tabs: TabItem<T>[];
  active: T;
  onChange: (id: T) => void;
}

export function PageTabs<T extends string>({ tabs, active, onChange }: PageTabsProps<T>): React.JSX.Element {
  return (
    <div role="tablist" className="glass-panel inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1">
      {tabs.map((t) => (
        <button key={t.id} role="tab" type="button" aria-selected={active === t.id} onClick={() => onChange(t.id)}
          className={cn("inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold transition", active === t.id ? "bg-foreground text-background shadow" : "text-muted-foreground hover:text-foreground")}>
          <t.Icon className="size-4" />{t.label}
        </button>
      ))}
    </div>
  );
}
