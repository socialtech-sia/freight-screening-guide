import { createFileRoute } from "@tanstack/react-router";
import { BellRing, Bell, Plus, Mail } from "lucide-react";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { portalHead } from "@/components/portal/portal-head";
import { WATCHLIST } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/watchlist")({
  head: () => portalHead("Watchlist", "Get told when the rules on your codes and routes change."),
  component: WatchlistPage,
});

function WatchlistPage(): React.JSX.Element {
  const alerts = WATCHLIST.filter((w) => w.isAlert).length;
  return (
    <>
      <PageHeader title="Watchlist" description="We re-check your codes and routes daily and tell you when something changes." action={<button type="button" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"><Plus className="size-4" />Watch a code</button>} />
      <PageBody>
      <div className="glass-panel glass-ink mb-4 flex flex-wrap items-center gap-4 rounded-3xl p-5 text-background">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/20 text-primary"><BellRing className="size-6" /></span>
        <div className="min-w-[180px] flex-1"><p className="text-lg font-black">{alerts} changes need your attention</p><p className="text-sm text-background/60">Daily digest goes to admin@socialtech.lv at 08:00 Riga time.</p></div>
        <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm font-semibold"><Mail className="size-4" />Email alerts on</span>
      </div>
      {WATCHLIST.length === 0 ? <p className="glass-panel rounded-3xl p-10 text-center text-muted-foreground">Nothing watched yet.</p> : (
        <div className="grid gap-3 md:grid-cols-2">
          {WATCHLIST.map((w) => (
            <article key={w.code} className={cn("glass-panel rounded-3xl p-5", w.isAlert && "border-destructive/30")}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0"><p className="font-mono text-lg font-black text-foreground">{w.code}</p><p className="truncate text-sm text-muted-foreground">{w.label} · {w.route}</p></div>
                <span className={cn("grid size-10 place-items-center rounded-full", w.isAlert ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>{w.isAlert ? <BellRing className="size-5" /> : <Bell className="size-5" />}</span>
              </div>
              <div className={cn("mt-4 rounded-2xl px-4 py-3 text-sm", w.isAlert ? "bg-destructive/8 font-semibold text-destructive" : "bg-muted text-muted-foreground")}>{w.change}</div>
              <p className="mt-3 text-xs text-muted-foreground">Last change: {w.changed}</p>
            </article>
          ))}
        </div>
      )}
      </PageBody>
    </>
  );
}
