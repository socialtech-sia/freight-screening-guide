import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, Gauge, ShieldCheck } from "lucide-react";
import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import { GlassCard } from "@/components/portal/glass-card";
import { PageBody, PageHeader, PortalTopBar } from "@/components/portal/portal-shell";
import { portalHead } from "@/components/portal/portal-head";
import { TrendChart } from "@/components/portal/trend-chart";
import { CountrySelect, PrimaryButton, TextInput } from "@/components/portal/form-controls";
import { ScreeningResult } from "@/components/portal/screening-result";
import { RecentTable } from "@/components/portal/recent-table";
import { mockVerdict, SCREENINGS } from "@/lib/portal-data";

export const Route = createFileRoute("/app/")({
  head: () => portalHead("Dashboard", "Today's screenings, verdicts and quota at a glance."),
  component: Dashboard,
});

const STATS = [
  { label: "Screenings", value: "12", sub: "Today", Icon: Activity, cls: "text-foreground" },
  { label: "Permitted", value: "7", sub: "58% today", Icon: ClearIcon, cls: "text-success" },
  { label: "Clarify", value: "3", sub: "25% today", Icon: ReviewIcon, cls: "text-warning" },
  { label: "Prohibited", value: "2", sub: "17% today", Icon: BlockIcon, cls: "text-destructive" },
];

function Dashboard(): React.JSX.Element {
  const [code, setCode] = useState("8457100000");
  const [from, setFrom] = useState("DE");
  const [to, setTo] = useState("");
  const [result, setResult] = useState<string[] | null>(null);
  return (
    <>
      <PortalTopBar />
      <PageHeader title="Good afternoon, Arturs" description="Here's what moved through CargoScreen today." action={<Link to="/app/screening" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25"><ShieldCheck className="size-4" />New screening</Link>} />
      <PageBody>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {STATS.map((s) => (
          <GlassCard key={s.label} className="p-5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground"><s.Icon className={`size-4 ${s.cls}`} />{s.label}</p>
            <p className="mt-3 text-4xl font-black text-foreground">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.sub}</p>
          </GlassCard>
        ))}
        <div className="glass-panel glass-ink col-span-2 rounded-3xl p-5 text-background lg:col-span-1">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-background/60"><Gauge className="size-4 text-primary" />Quota</p>
          <p className="mt-3 text-2xl font-black">Unlimited</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-background/10"><div className="h-full w-1/3 rounded-full bg-primary" /></div>
          <p className="mt-2 text-xs text-background/60">312 used this month · Team plan</p>
        </div>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <GlassCard title="Screenings — last 30 days"><TrendChart /></GlassCard>
        <GlassCard title="Quick screen">
          <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setResult([from, to]); }}>
            <TextInput value={code} onChange={(e) => setCode(e.target.value)} className="font-mono" aria-label="Commodity code" />
            <div className="grid grid-cols-2 gap-3">
              <CountrySelect aria-label="Origin" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Origin…" />
              <CountrySelect aria-label="Destination" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Destination…" />
            </div>
            <PrimaryButton className="w-full" isDisabled={!code || !from || !to}>Screen<ArrowRight className="size-4" /></PrimaryButton>
          </form>
          {result && <div className="mt-4"><ScreeningResult code={code} route={result} status={mockVerdict(result)} /></div>}
        </GlassCard>
      </div>
      <GlassCard className="mt-4" title="Recent screenings" action={<Link to="/app/history" className="inline-flex items-center gap-1 text-sm font-bold text-primary">View all<ArrowRight className="size-4" /></Link>}>
        <RecentTable rows={SCREENINGS.slice(0, 5)} />
      </GlassCard>
      </PageBody>
    </>
  );
}
