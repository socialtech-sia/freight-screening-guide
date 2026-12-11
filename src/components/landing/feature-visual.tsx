import { Bell, FileText, Mail, Pencil, Upload } from "lucide-react";
import { ClearIcon } from "@/components/verdict-icons";
import { LogoSymbol } from "@/components/logo-symbol";
import { VerdictBadge } from "@/components/portal/verdict-badge";
import { codeDescription, explainScreening } from "@/lib/screening-engine";
import { WATCHLIST } from "@/lib/portal-data";

export type FeatureVisualKind = "smart" | "manifest" | "parties" | "report" | "watchlist";

export interface FeatureVisualProps {
  kind: FeatureVisualKind;
}

const SAMPLE_ROWS = [
  { code: "8457100000", route: ["DE", "PL", "KG"] },
  { code: "9403300000", route: ["LV", "FI"] },
  { code: "7408110000", route: ["PL", "AE"] },
];
const MINI_BADGE = "[&_span]:h-6 [&_span]:w-[78px] [&_span]:grid-cols-[12px_minmax(0,1fr)] [&_span]:gap-1 [&_span]:px-1.5 [&_span]:py-1 [&_span]:text-[8px] [&_svg]:size-3";
const WINDOW = "feature-visual-fade absolute inset-x-2 top-3 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl";

function ManifestVisual(): React.JSX.Element {
  return (
    <div className="relative h-72" aria-label="Preview of Batch screening">
      <div className={`${WINDOW} rotate-[-1deg]`}>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Upload className="size-3.5 text-primary" /><p className="text-[10px] font-bold">Batch screening</p>
          <span className="ml-auto text-[8px] text-muted-foreground">Demo</span>
        </div>
        <div className="px-3 py-3">
          <p className="text-[10px] font-bold">manifest-dec.xlsx <span className="font-normal text-muted-foreground">· 3 lines</span></p>
          <div className="mt-2 flex gap-1 text-[8px] font-semibold">
            <span className="rounded-full bg-foreground px-2 py-1 text-background">All · 3</span>
            <span className="rounded-full bg-muted px-2 py-1 text-muted-foreground">Prohibited · 1</span>
            <span className="rounded-full bg-muted px-2 py-1 text-muted-foreground">Clarify · 1</span>
          </div>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] text-[8px] uppercase tracking-wider text-muted-foreground"><span>Code / Route</span><span>Verdict</span></div>
          {SAMPLE_ROWS.map((row) => (
            <div key={row.code} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-border py-2 last:border-0">
              <div className="min-w-0"><p className="font-mono text-[10px] font-bold">{row.code}</p><p className="mt-0.5 text-[8px] text-muted-foreground">{row.route.join(" → ")}</p></div>
              <div className={MINI_BADGE}><VerdictBadge status={explainScreening(row.route).status} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SmartCheckVisual(): React.JSX.Element {
  return (
    <div className="relative h-72" aria-label="Preview of Smart check">
      <div className={`${WINDOW} rotate-[1deg]`}>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-[10px] font-bold"><Mail className="size-3.5 text-primary" />Smart check<span className="ml-auto text-[8px] font-normal text-muted-foreground">Demo</span></div>
        <div className="p-4">
          <p className="text-[9px] font-bold">1 · Paste a client email</p>
          <p className="mt-2 rounded-xl border border-border bg-surface p-2 text-[9px] leading-relaxed text-muted-foreground">Ship 2 <mark className="rounded bg-primary/15 text-foreground">CNC machining centres</mark> from <mark className="rounded bg-primary/15 text-foreground">Stuttgart</mark> via Poland to Bishkek.</p>
          <div className="mt-3 flex items-center justify-between text-[9px] font-bold"><span>2 · Check what we found</span><Pencil className="size-3 text-primary" /></div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[9px]"><div className="rounded-lg border border-border p-2"><p className="text-[7px] text-muted-foreground">Commodity code</p><p className="mt-1 font-mono font-bold">8457100000</p></div><div className="rounded-lg border border-border p-2"><p className="text-[7px] text-muted-foreground">Route</p><p className="mt-1 font-bold">DE → PL → KG</p></div></div>
        </div>
      </div>
      <div className={`absolute bottom-0 right-0 rounded-xl border border-border bg-card p-2 shadow-xl ${MINI_BADGE}`}><VerdictBadge status={explainScreening(["DE", "PL", "KG"]).status} /></div>
    </div>
  );
}

function PartiesVisual(): React.JSX.Element {
  return (
    <div className="relative h-72" aria-label="Preview of party screening">
      <div className={WINDOW}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3"><p className="text-[10px] font-bold">Parties · Shipment details</p><span className="text-[8px] text-muted-foreground">Demo</span></div>
        <div className="space-y-2 p-4">
          {[
            { role: "Shipper", name: "Baltic CNC GmbH", country: "Germany" },
            { role: "Consignee", name: "Altyn Tech LLC", country: "Kyrgyzstan" },
            { role: "End-user", name: "Ala-Too Engineering", country: "Kyrgyzstan" },
          ].map((party) => (
            <div key={party.role} className="rounded-xl border border-border bg-surface/70 px-3 py-2"><p className="text-[8px] text-muted-foreground">{party.role} · {party.country}</p><p className="mt-1 text-[10px] font-bold">{party.name}</p></div>
          ))}
          <p className="text-[8px] text-muted-foreground">Confirm the recipient and final end use.</p>
        </div>
      </div>
    </div>
  );
}

function ReportVisual(): React.JSX.Element {
  return (
    <div className="relative h-72" aria-label="Preview of screening report">
      <div className="feature-visual-fade absolute left-1/2 top-1 w-60 -translate-x-1/2 rotate-2 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border pb-2"><LogoSymbol size="xs" /><p className="text-[9px] font-extrabold tracking-wider">CARGOSCREEN</p><FileText className="ml-auto size-3.5 text-muted-foreground" /></div>
        <div className="mt-3 flex justify-between text-[7px] uppercase tracking-wider text-muted-foreground"><span>CS-2485</span><span>Demo report</span></div>
        <p className="mt-1 text-sm font-extrabold">Screening report</p><p className="mt-1 text-[7px] text-muted-foreground">09 Dec 2026 · 08:19 UTC</p>
        <div className={`mt-3 flex items-center justify-between rounded-lg bg-destructive/5 p-2 ${MINI_BADGE}`}><span className="text-[10px] font-extrabold text-destructive">Do not ship</span><VerdictBadge status="blocked" /></div>
        <p className="mt-3 font-mono text-[9px] font-bold">8457100000 · DE → PL → KG</p>
        <p className="mt-1 text-[8px] text-muted-foreground">{codeDescription("8457100000")}</p>
        <div className="mt-3 border-t border-border pt-2"><p className="text-[8px] font-bold">Why · Anti-circumvention</p><p className="mt-1 text-[7px] text-muted-foreground">Reg. (EU) 833/2014 · Art. 12g</p><p className="mt-2 text-[7px] font-semibold">Next action · Compliance review before shipment</p></div>
      </div>
    </div>
  );
}

function WatchlistVisual(): React.JSX.Element {
  return (
    <div className="relative h-72" aria-label="Preview of Watchlist">
      <div className={`${WINDOW} rotate-[-1deg]`}>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-[10px] font-bold"><Bell className="size-3.5 text-primary" />Watchlist<span className="ml-auto text-[8px] font-normal text-muted-foreground">Demo</span></div>
        <div className="p-4">
          <div className="flex items-center gap-2 rounded-lg bg-warning/10 p-2 text-[9px] font-bold"><Bell className="size-3 text-warning" />A saved code has changed</div>
          {[WATCHLIST[1], WATCHLIST[3]].map((item) => item && (
            <div key={item.code} className="mt-3 border-b border-border pb-3 last:border-0"><div className="flex items-center justify-between"><p className="font-mono text-[10px] font-bold">{item.code}</p>{item.isAlert ? <span className="text-[8px] font-bold text-warning">Changed</span> : <ClearIcon className="size-4 text-success" />}</div><p className="mt-1 text-[9px] text-muted-foreground">{item.label} · {item.route}</p><p className="mt-1 text-[8px] text-muted-foreground">{item.change}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeatureVisual({ kind }: FeatureVisualProps): React.JSX.Element {
  if (kind === "smart") return <SmartCheckVisual />;
  if (kind === "manifest") return <ManifestVisual />;
  if (kind === "parties") return <PartiesVisual />;
  if (kind === "report") return <ReportVisual />;
  return <WatchlistVisual />;
}
