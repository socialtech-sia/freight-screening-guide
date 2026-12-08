import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileSearch, Sparkles, Info, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/portal/glass-card";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { PageTabs, type TabItem } from "@/components/portal/page-tabs";
import { portalHead } from "@/components/portal/portal-head";
import { Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";
import { CodeProfile } from "@/components/portal/code-profile";

type Tab = "profile" | "find";
const TABS: TabItem<Tab>[] = [
  { id: "profile", label: "Code profile", Icon: FileSearch },
  { id: "find", label: "Find code", Icon: Sparkles },
];

const SUGGESTIONS = [
  { code: "7404000000", text: "Copper waste and scrap", score: 94, bar: "w-[94%]" },
  { code: "7408110000", text: "Wire of refined copper, max cross-section > 6 mm", score: 71, bar: "w-[71%]" },
  { code: "8544499190", text: "Other electric conductors, for voltage ≤ 1 000 V", score: 48, bar: "w-[48%]" },
];

export const Route = createFileRoute("/app/codes")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } => (search["tab"] === "find" ? { tab: "find" } : {}),
  head: () => portalHead("Codes", "See what's attached to a commodity code, or find the right code from a description."),
  component: CodesPage,
});

function CodesPage(): React.JSX.Element {
  const { tab = "profile" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader title="Codes" description="Look up a code's restrictions, or let us find the code from a goods description." />
      <div className="mb-5 shrink-0"><PageTabs tabs={TABS} active={tab} onChange={(id) => void navigate({ search: id === "find" ? { tab: "find" } : {} })} /></div>
      <PageBody>
      {tab === "profile" ? <ProfileTab /> : <FindTab onPick={() => void navigate({ search: {} })} />}
      </PageBody>
    </>
  );
}

function ProfileTab(): React.JSX.Element {
  const [code, setCode] = useState("8505902100");
  const [shown, setShown] = useState<string | null>(null);
  return (
    <div className="space-y-4">
      <GlassCard>
        <form className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_auto] md:items-end" onSubmit={(e) => { e.preventDefault(); setShown(code); }}>
          <Field label="TARIC / CN commodity code"><TextInput value={code} onChange={(e) => setCode(e.target.value)} className="font-mono" /></Field>
          <Field label="As of date"><TextInput type="date" defaultValue="2026-12-08" /></Field>
          <PrimaryButton isDisabled={!code}>View profile</PrimaryButton>
        </form>
      </GlassCard>
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground">
        <Info className="size-4 text-warning" /><b>Code profile — not a verdict.</b> A verdict requires a route.
        <Link to="/app/screening" className="inline-flex items-center gap-1 font-bold text-primary">Screen with a route<ArrowRight className="size-3.5" /></Link>
      </div>
      {shown ? <CodeProfile code={shown} /> : <div className="glass-panel rounded-3xl p-10 text-center text-muted-foreground">Enter a commodity code above to see what's on it.</div>}
    </div>
  );
}

function FindTab({ onPick }: { onPick: () => void }): React.JSX.Element {
  const [text, setText] = useState("");
  const [isDone, setIsDone] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <GlassCard title="Product or goods description">
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder="e.g. copper scrap, insulation grade, 5mm diameter…" className="w-full rounded-2xl border border-border bg-background/70 p-4 text-sm outline-hidden focus:border-primary" />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryButton type="button" isDisabled={!text.trim()} onClick={() => setIsDone(true)}><Sparkles className="size-4" />Find code</PrimaryButton>
          <span className="text-xs text-muted-foreground">Plan limit: 1 000 / month · 184 used</span>
        </div>
      </GlassCard>
      <GlassCard title="Suggested codes">
        {isDone ? (
          <ul className="space-y-3">
            {SUGGESTIONS.map((s) => (
              <li key={s.code} className="rounded-2xl border border-border bg-background/60 p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0"><p className="font-mono font-bold text-foreground">{s.code}</p><p className="truncate text-sm text-muted-foreground">{s.text}</p></div>
                  <button type="button" onClick={onPick} className="rounded-full bg-foreground px-4 py-2 text-xs font-bold text-background">Use</button>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full bg-primary ${s.bar}`} /></div>
                <p className="mt-1 text-xs text-muted-foreground">{s.score}% match</p>
              </li>
            ))}
          </ul>
        ) : <p className="py-10 text-center text-sm text-muted-foreground">Describe the goods to get ranked code suggestions.</p>}
      </GlassCard>
    </div>
  );
}
