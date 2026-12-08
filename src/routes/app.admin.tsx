import { createFileRoute } from "@tanstack/react-router";
import { Database, RefreshCw, Building2, Activity } from "lucide-react";
import { GlassCard } from "@/components/portal/glass-card";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { portalHead } from "@/components/portal/portal-head";
import { RecentTable } from "@/components/portal/recent-table";
import { SCREENINGS } from "@/lib/portal-data";

const SOURCES = [
  { name: "TARIC (DG TAXUD)", updated: "8 Dec 2026, 06:00", rows: "785,867 measures" },
  { name: "EU Financial Sanctions (FSF)", updated: "8 Dec 2026, 06:10", rows: "5,912 entries" },
  { name: "OFAC SDN", updated: "8 Dec 2026, 06:12", rows: "17,804 entries" },
  { name: "UK OFSI", updated: "7 Dec 2026, 22:00", rows: "4,355 entries" },
  { name: "UN Security Council", updated: "7 Dec 2026, 22:05", rows: "1,004 entries" },
];

const KPIS = [
  { label: "Organisations", value: "38", Icon: Building2 },
  { label: "Active users", value: "214", Icon: Activity },
  { label: "Screenings / 30d", value: "9,482", Icon: Database },
];

export const Route = createFileRoute("/app/admin")({
  head: () => portalHead("Admin", "Data sources, organisations and platform activity."),
  component: AdminPage,
});

function AdminPage(): React.JSX.Element {
  return (
    <>
      <PageHeader title="Admin" description="Data freshness, organisations and everything screened on the platform." />
      <PageBody>
      <div className="grid gap-3 sm:grid-cols-3">
        {KPIS.map((k) => (
          <GlassCard key={k.label} className="flex items-center gap-4 p-5">
            <span className="grid size-12 place-items-center rounded-2xl bg-primary/12 text-primary"><k.Icon className="size-6" /></span>
            <div><p className="text-3xl font-black text-foreground">{k.value}</p><p className="text-xs font-semibold text-muted-foreground">{k.label}</p></div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="mt-4" title="Primary data sources" action={<button type="button" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-bold text-foreground"><RefreshCw className="size-4" />Sync now</button>}>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {SOURCES.map((s) => (
            <li key={s.name} className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="flex items-center gap-2 font-bold text-foreground"><span className="size-2 rounded-full bg-success" />{s.name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.rows}</p>
              <p className="text-xs text-muted-foreground">Updated {s.updated}</p>
            </li>
          ))}
        </ul>
      </GlassCard>
      <GlassCard className="mt-4" title="Platform activity"><RecentTable rows={SCREENINGS} hasUser /></GlassCard>
      </PageBody>
    </>
  );
}
