import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, Search } from "lucide-react";
import { GlassCard } from "@/components/portal/glass-card";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { portalHead } from "@/components/portal/portal-head";
import { RecentTable } from "@/components/portal/recent-table";
import { SCREENINGS, type VerdictStatus } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

const FILTERS: Array<{ id: VerdictStatus | "all"; label: string }> = [
  { id: "all", label: "All" }, { id: "cleared", label: "Permitted" }, { id: "review", label: "Clarify" }, { id: "blocked", label: "Prohibited" },
];

export const Route = createFileRoute("/app/history")({
  head: () => portalHead("History", "Every screening your team ran, with its dated PDF report."),
  component: HistoryPage,
});

function HistoryPage(): React.JSX.Element {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<VerdictStatus | "all">("all");
  const rows = SCREENINGS.filter((s) => (filter === "all" || s.status === filter) && (s.code.includes(query) || s.description.toLowerCase().includes(query.toLowerCase())));
  return (
    <>
      <PageHeader title="History" description="Your audit trail: every check, its verdict and the PDF snapshot." action={<button type="button" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-background/70 px-5 text-sm font-bold text-foreground"><Download className="size-4" />Export CSV</button>} />
      <PageBody>
      <GlassCard>
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search code or goods…" aria-label="Search history" className="h-11 w-full rounded-full border border-border bg-background/70 pl-11 pr-4 text-sm outline-hidden focus:border-primary" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => <button key={f.id} type="button" onClick={() => setFilter(f.id)} className={cn("rounded-full px-4 py-2 text-sm font-semibold transition", filter === f.id ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground")}>{f.label}</button>)}
          </div>
        </div>
        <RecentTable rows={rows} hasUser />
      </GlassCard>
      </PageBody>
    </>
  );
}
