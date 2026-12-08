import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Sheet, Sparkles, Plus, X, Users, Upload } from "lucide-react";
import { GlassCard } from "@/components/portal/glass-card";
import { PageHeader } from "@/components/portal/portal-shell";
import { PageTabs, type TabItem } from "@/components/portal/page-tabs";
import { portalHead } from "@/components/portal/portal-head";
import { CountrySelect, Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";
import { ScreeningResult } from "@/components/portal/screening-result";
import { SmartCheck } from "@/components/portal/smart-check";
import { mockVerdict } from "@/lib/portal-data";

type Tab = "code" | "batch" | "smart";
const TABS: TabItem<Tab>[] = [
  { id: "code", label: "By code", Icon: ShieldCheck },
  { id: "batch", label: "Batch screening", Icon: Sheet },
  { id: "smart", label: "Smart check", Icon: Sparkles },
];

export const Route = createFileRoute("/app/screening")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } => {
    const t = search["tab"];
    return t === "batch" || t === "smart" ? { tab: t } : {};
  },
  head: () => portalHead("Screening", "Screen a commodity code against the whole route."),
  component: ScreeningPage,
});

function ScreeningPage(): React.JSX.Element {
  const { tab = "code" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader title="Screening" description="Code + route → verdict, reasons and the source regulation." />
      <div className="mb-6"><PageTabs tabs={TABS} active={tab} onChange={(id) => void navigate({ search: id === "code" ? {} : { tab: id } })} /></div>
      {tab === "code" && <ByCode />}
      {tab === "batch" && <Batch />}
      {tab === "smart" && <SmartCheck />}
    </>
  );
}

function ByCode(): React.JSX.Element {
  const [code, setCode] = useState("");
  const [from, setFrom] = useState("");
  const [transit, setTransit] = useState<string[]>([]);
  const [to, setTo] = useState("");
  const [result, setResult] = useState<string[] | null>(null);
  const [isPartiesOpen, setIsPartiesOpen] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-[420px_minmax(0,1fr)]">
      <GlassCard>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setResult([from, ...transit, to]); }}>
          <div className="flex gap-1 rounded-full bg-muted p-1 text-xs font-bold">
            {["EU TARIC/CN", "UKTZED", "EAEU TN VED"].map((n, i) => <span key={n} className={i === 0 ? "flex-1 rounded-full bg-background py-2 text-center shadow-sm" : "flex-1 py-2 text-center text-muted-foreground"}>{n}</span>)}
          </div>
          <Field label="TARIC / CN commodity code"><TextInput value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. 8457100000" className="font-mono" /></Field>
          <Field label="Origin"><CountrySelect value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Transit <span className="font-normal text-muted-foreground">(in order)</span></p>
            {transit.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {transit.map((c, i) => <button key={`${c}-${i}`} type="button" onClick={() => setTransit(transit.filter((_, j) => j !== i))} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{c}<X className="size-3" /></button>)}
              </div>
            )}
            <CountrySelect value="" aria-label="Add transit country" placeholder="+ Add transit country…" onChange={(e) => { if (e.target.value) setTransit([...transit, e.target.value]); }} />
          </div>
          <Field label="Destination"><CountrySelect value={to} onChange={(e) => setTo(e.target.value)} /></Field>
          <Field label="Verdict as of date"><TextInput type="date" defaultValue="2026-12-08" /></Field>
          <div className="rounded-2xl border border-border bg-background/60">
            <button type="button" onClick={() => setIsPartiesOpen(!isPartiesOpen)} className="flex w-full items-center gap-2 p-4 text-sm font-semibold text-foreground"><Users className="size-4 text-primary" />Check counterparties <span className="font-normal text-muted-foreground">(optional)</span><Plus className="ml-auto size-4" /></button>
            {isPartiesOpen && <div className="space-y-3 px-4 pb-4"><TextInput placeholder="Consignee name" /><TextInput placeholder="End user name" /></div>}
          </div>
          <PrimaryButton className="w-full" isDisabled={!code || !from || !to}>Screen cargo</PrimaryButton>
        </form>
      </GlassCard>
      {result ? <ScreeningResult code={code} route={result} status={mockVerdict(result)} /> : (
        <div className="glass-panel grid min-h-80 place-items-center rounded-3xl border-dashed p-8 text-center">
          <div><ShieldCheck className="mx-auto size-12 text-primary/40" /><p className="mt-3 text-muted-foreground">Fill in the form and click <b className="text-foreground">Screen cargo</b> to see the verdict.</p></div>
        </div>
      )}
    </div>
  );
}

function Batch(): React.JSX.Element {
  const [isDone, setIsDone] = useState(false);
  return (
    <GlassCard>
      <button type="button" onClick={() => setIsDone(true)} className="grid w-full place-items-center rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 px-6 py-14 text-center transition hover:bg-primary/10">
        <Upload className="size-10 text-primary" />
        <p className="mt-4 text-lg font-bold text-foreground">Drop a manifest or invoice (XLSX, CSV)</p>
        <p className="mt-1 text-sm text-muted-foreground">Columns: code, origin, transit, destination. Up to 500 lines per file.</p>
      </button>
      {isDone && <p className="mt-4 rounded-2xl bg-success/10 p-4 text-sm font-semibold text-foreground">manifest-dec.xlsx · 48 lines screened — 41 permitted, 5 clarify, 2 prohibited.</p>}
    </GlassCard>
  );
}
