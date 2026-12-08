import { UserPlus } from "lucide-react";
import { GlassCard } from "./glass-card";
import { TEAM } from "@/lib/portal-data";

export function TeamPanel(): React.JSX.Element {
  return (
    <GlassCard title="Team · 4 of 5 seats" action={<button type="button" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"><UserPlus className="size-4" />Invite</button>}>
      <ul className="grid gap-3 md:grid-cols-2">
        {TEAM.map((m) => (
          <li key={m.email} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-background/60 p-4">
            <span className="grid size-11 place-items-center rounded-full bg-accent font-black text-accent-foreground">{m.name.split(" ").map((p) => p[0] ?? "").join("")}</span>
            <div className="min-w-0"><p className="truncate font-bold text-foreground">{m.name}</p><p className="truncate text-xs text-muted-foreground">{m.email} · {m.last}</p></div>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-foreground">{m.role}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
