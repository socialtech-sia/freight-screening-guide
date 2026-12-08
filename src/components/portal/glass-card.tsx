import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}

export function GlassCard({ children, className, title, action }: GlassCardProps): React.JSX.Element {
  return (
    <section className={cn("glass-panel rounded-3xl p-5 sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          {title && <h2 className="truncate text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
