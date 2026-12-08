import { AlertTriangle, Bell, Check, CheckCircle2, FileText, Mail, ShieldCheck, XCircle } from "lucide-react";

export type FeatureVisualKind = "smart" | "manifest" | "parties" | "report" | "watchlist";

export interface FeatureVisualProps {
  kind: FeatureVisualKind;
}

function SmartCheckVisual(): React.JSX.Element {
  return (
    <div className="relative h-52">
      <div className="absolute inset-x-2 top-5 rotate-[-2deg] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-2xl">
        <div className="flex items-center gap-2 text-xs font-bold"><Mail className="size-4 text-primary" />Client email</div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Please check a CNC machining centre from Hamburg to Bishkek via Warsaw…</p>
        <div className="mt-4 flex gap-2"><span className="rounded-md bg-accent px-2 py-1 text-[10px] font-bold text-accent-foreground">8457 10 90</span><span className="rounded-md bg-accent px-2 py-1 text-[10px] font-bold text-accent-foreground">DE → PL → KG</span></div>
      </div>
      <div className="absolute bottom-1 right-0 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-xs font-bold text-destructive shadow-xl"><XCircle className="size-4" />Do not ship</div>
    </div>
  );
}

function ManifestVisual(): React.JSX.Element {
  const rows = [
    { code: "8457 10 90", route: "DE → KG", label: "Blocked", Icon: XCircle, cls: "text-destructive", position: "top-3 rotate-[-1.5deg]" },
    { code: "0303 14 00", route: "DE → FR", label: "Clear", Icon: CheckCircle2, cls: "text-success", position: "top-16 rotate-0" },
    { code: "8504 40 90", route: "RU → DE", label: "Review", Icon: AlertTriangle, cls: "text-warning", position: "top-[116px] rotate-[1.5deg]" },
  ];
  return (
    <div className="relative h-52 pt-4">
      {rows.map((row) => (
        <div key={row.code} className={`absolute inset-x-3 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl ${row.position}`}>
          <row.Icon className={`size-5 shrink-0 ${row.cls}`} />
          <div><p className="text-xs font-bold">{row.code}</p><p className="mt-1 text-[10px] text-muted-foreground">{row.route}</p></div>
          <span className={`ml-auto text-[10px] font-bold uppercase ${row.cls}`}>{row.label}</span>
        </div>
      ))}
    </div>
  );
}

function PartiesVisual(): React.JSX.Element {
  return (
    <div className="relative h-52 pt-4">
      <div className="absolute inset-x-2 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-2xl">
        <div className="flex items-center justify-between"><p className="text-xs font-bold">Parties screened</p><ShieldCheck className="size-5 text-primary" /></div>
        {["Shipper · Baltic CNC GmbH", "Consignee · Bishkek Tools", "End-user · Ala-Too Engineering"].map((party) => (
          <div key={party} className="mt-3 flex items-center gap-2 rounded-lg bg-surface px-3 py-2.5 text-[10px] font-semibold"><Check className="size-3.5 text-success" />{party}<span className="ml-auto text-[9px] text-muted-foreground">13 lists</span></div>
        ))}
      </div>
    </div>
  );
}

function ReportVisual(): React.JSX.Element {
  return (
    <div className="relative h-52">
      <div className="absolute left-1/2 top-3 h-52 w-44 -translate-x-1/2 rotate-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border pb-3"><ShieldCheck className="size-4 text-primary" /><FileText className="size-4 text-muted-foreground" /></div>
        <p className="mt-4 text-[9px] uppercase tracking-widest text-muted-foreground">Dated snapshot</p><p className="mt-1 text-sm font-extrabold">Screening report</p>
        <div className="mt-4 rounded-lg bg-destructive/10 p-3 text-xs font-black text-destructive">DO NOT SHIP</div>
        <div className="mt-4 space-y-2"><div className="h-1.5 rounded-full bg-secondary" /><div className="h-1.5 w-4/5 rounded-full bg-secondary" /><div className="h-1.5 w-3/5 rounded-full bg-secondary" /></div>
      </div>
    </div>
  );
}

function WatchlistVisual(): React.JSX.Element {
  return (
    <div className="relative h-52 pt-4">
      <div className="absolute inset-x-2 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-2xl">
        <div className="flex items-center gap-2 text-xs font-bold"><Bell className="size-4 text-primary" />Watchlist alert</div>
        <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">A measure changed for one of your saved commodity codes.</p>
        <div className="mt-4 flex items-center rounded-xl bg-surface p-3"><span className="text-xs font-bold">8457 10 90</span><span className="ml-auto rounded-full bg-warning/20 px-2 py-1 text-[9px] font-bold text-foreground">Updated</span></div>
        <div className="mt-2 flex items-center rounded-xl bg-surface p-3"><span className="text-xs font-bold">8504 40 90</span><span className="ml-auto rounded-full bg-success/10 px-2 py-1 text-[9px] font-bold text-success">Monitored</span></div>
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
